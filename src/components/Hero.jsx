import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { Play, BookOpen, Calendar, Award, ChevronDown, Video, Trophy } from 'lucide-react';
import { fadeInUp, containerMax } from '../utils/animations';
import { images } from '../constants/images';

const stats = [
  { value: 1.36, suffix: 'M+', label: 'YouTube Subscribers', decimals: 2 },
  { value: 185, suffix: 'M+', label: 'Total Views', decimals: 0 },
  { value: 3800, suffix: '+', label: 'Videos', decimals: 0 },
  { value: 80, suffix: '+', label: 'Selections 2025', decimals: 0 },
];

const trustBadges = [
  { icon: Award, text: 'Ex-Civil Servant Led' },
  { icon: Video, text: '1.36M+ YouTube' },
  { icon: Trophy, text: 'AIR 8 Topper 2025' },
];

function AnimatedCounter({ end, suffix, decimals = 0 }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const started = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started.current) {
          started.current = true;
          const duration = 2200;
          const start = performance.now();
          const animate = (now) => {
            const progress = Math.min((now - start) / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            setCount(end * eased);
            if (progress < 1) requestAnimationFrame(animate);
          };
          requestAnimationFrame(animate);
        }
      },
      { threshold: 0.2 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [end]);

  const formatted =
    decimals > 0 ? count.toFixed(decimals) : Math.floor(count).toLocaleString();

  return (
    <span ref={ref} className="font-display text-xl font-bold text-[#c9a84c] sm:text-2xl">
      {formatted}
      {suffix}
    </span>
  );
}

export default function Hero() {
  const sectionRef = useRef(null);
  const portraitRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.to(portraitRef.current, {
        y: -12,
        duration: 2.8,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="hero"
      className="relative min-h-0 overflow-hidden"
    >
      {/* Background */}
      <div className="absolute inset-0">
        <img
          src={images.campus}
          alt=""
          aria-hidden="true"
          className="h-full w-full scale-105 object-cover object-center"
          loading="eager"
        />
        <div className="absolute inset-0 bg-[#0a0a0a]/82" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0a0a0a] via-[#0a0a0a]/70 to-[#0a0a0a]/20 lg:via-[#0a0a0a]/55" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-[#0a0a0a]/20 to-transparent" />
        <div className="hero-shine absolute inset-0 opacity-40" aria-hidden="true" />
      </div>

      {/* Decorative orbs */}
      <div className="pointer-events-none absolute -left-32 top-1/4 h-72 w-72 rounded-full bg-[#c9a84c]/15 blur-[100px]" />
      <div className="pointer-events-none absolute -right-20 bottom-1/4 h-64 w-64 rounded-full bg-[#c9a84c]/10 blur-[90px]" />

      <div
        className={`relative z-10 flex flex-col justify-center ${containerMax} w-full px-4 pb-20 pt-24 sm:px-6 sm:pb-16 sm:pt-28 lg:px-8`}
      >
        <div className="grid items-center gap-6 lg:grid-cols-12 lg:gap-6 xl:gap-8">
          {/* Copy */}
          <div className="min-w-0 text-center lg:col-span-7 lg:text-left">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15 }}
              className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#c9a84c]/35 bg-[#c9a84c]/10 px-4 py-1.5 backdrop-blur-md"
            >
              <img
                src={images.logo}
                alt=""
                className="h-6 w-6 rounded-full object-cover"
                aria-hidden="true"
              />
              <span className="text-xs font-semibold uppercase tracking-widest text-[#c9a84c] sm:text-sm">
                Dr. Tanu Jain · Ex-Civil Servant
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 28 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.85 }}
              className="font-display text-[2rem] font-bold leading-[1.1] tracking-tight text-white sm:text-4xl md:text-5xl lg:text-[2.75rem] xl:text-5xl"
            >
              <span className="block text-glow-gold">India&apos;s Premium</span>
              <span className="hero-gold-text mt-1 block">UPSC Mentorship</span>
              <span className="mt-1 block text-white/95">Platform</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.45 }}
              className="mx-auto mt-4 max-w-lg text-sm leading-relaxed text-white/75 sm:text-base lg:mx-0"
            >
              Strategy, mentorship & real civil service experience — from Prelims to
              Interview, under one trusted institute.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.55 }}
              className="mt-4 flex flex-wrap items-center justify-center gap-2 lg:justify-start"
            >
              {trustBadges.map(({ icon: Icon, text }) => (
                <span
                  key={text}
                  className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-xs text-white/80 backdrop-blur-sm"
                >
                  <Icon size={14} className="text-[#c9a84c]" />
                  {text}
                </span>
              ))}
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.65 }}
              className="mt-6 flex flex-col gap-2.5 sm:flex-row sm:flex-wrap sm:justify-center lg:justify-start"
            >
              <a
                href="#courses"
                className="hero-cta-primary inline-flex items-center justify-center gap-2 rounded-full bg-[#c9a84c] px-6 py-3 text-sm font-bold text-[#0a0a0a] transition-transform hover:scale-[1.03] sm:px-7 sm:py-3.5"
              >
                <BookOpen size={18} />
                Explore Courses
              </a>
              <a
                href="#toppers"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-white/20 bg-white/10 px-6 py-3 text-sm font-medium text-white backdrop-blur-md transition-all hover:border-[#c9a84c]/50 hover:bg-white/15 sm:py-3.5"
              >
                <Play size={18} />
                Success Stories
              </a>
              <a
                href="#contact"
                className="inline-flex items-center justify-center gap-2 rounded-full border-2 border-[#c9a84c]/50 px-6 py-3 text-sm font-semibold text-[#c9a84c] transition-all hover:bg-[#c9a84c]/15"
              >
                <Calendar size={18} />
                Book Counseling
              </a>
            </motion.div>
          </div>

          {/* Portrait — no floating overlays (clashed with WhatsApp/chat on mobile) */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4, duration: 0.9 }}
            className="mx-auto w-full max-w-xs sm:max-w-sm lg:col-span-5 lg:max-w-md xl:max-w-lg"
          >
            <div className="rounded-[1.75rem] bg-gradient-to-br from-[#c9a84c]/50 via-[#c9a84c]/15 to-transparent p-[2px]">
              <div
                ref={portraitRef}
                className="relative overflow-hidden rounded-[1.65rem] border border-[#c9a84c]/30 bg-[#141414] shadow-[0_20px_60px_rgba(0,0,0,0.5)]"
              >
                <img
                  src={images.heroPortrait}
                  alt="Dr. Tanu Jain — Founder, Tathastu ICS"
                  className="aspect-[4/5] max-h-[280px] w-full object-cover object-top sm:max-h-[320px] lg:max-h-[360px]"
                  loading="eager"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-[#0a0a0a]/20 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-4 sm:p-5">
                  <div className="flex items-end justify-between gap-3">
                    <div className="min-w-0">
                      <p className="font-display text-base font-bold text-white sm:text-xl">
                        Dr. Tanu Jain
                      </p>
                      <p className="text-xs text-[#c9a84c] sm:text-sm">
                        Founder · Ex-Civil Servant
                      </p>
                    </div>
                    <img
                      src={images.logo}
                      alt="Tathastu ICS"
                      className="h-10 w-10 shrink-0 rounded-full border border-[#c9a84c]/40 object-cover sm:h-12 sm:w-12"
                    />
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Stats strip */}
        <motion.div
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="mt-8 rounded-2xl border border-white/10 bg-white/[0.04] p-3 backdrop-blur-2xl sm:mt-10 sm:p-4"
        >
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-4 sm:gap-6">
            {stats.map((stat, i) => (
              <div
                key={stat.label}
                className={`min-w-0 text-center sm:text-left ${
                  i < stats.length - 1 ? 'sm:border-r sm:border-white/10 sm:pr-6' : ''
                }`}
              >
                <AnimatedCounter
                  end={stat.value}
                  suffix={stat.suffix}
                  decimals={stat.decimals}
                />
                <p className="mt-1 text-[11px] text-white/55 sm:text-xs">{stat.label}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Scroll cue — hidden on small screens (FABs occupy bottom-right) */}
      <motion.a
        href="#about"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="absolute bottom-6 left-1/2 z-10 hidden -translate-x-1/2 flex-col items-center gap-1 text-white/40 transition-colors hover:text-[#c9a84c] sm:flex"
        aria-label="Scroll to about"
      >
        <span className="text-[10px] uppercase tracking-[0.2em]">Discover</span>
        <ChevronDown size={20} className="animate-bounce" />
      </motion.a>
    </section>
  );
}
