export const fadeInUp = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
  },
};

export const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.12, delayChildren: 0.1 },
  },
};

export const glassCard =
  'rounded-2xl border border-white/10 bg-white/5 backdrop-blur-xl transition-all duration-300 hover:scale-[1.03] hover:border-[#c9a84c]/50 hover:shadow-[0_0_30px_rgba(201,168,76,0.15)]';

export const sectionPadding = 'px-4 sm:px-6 lg:px-8 py-20 lg:py-28';
export const containerMax = 'mx-auto max-w-7xl';
