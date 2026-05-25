import { motion } from 'framer-motion';
import {
  Video,
  Camera,
  Send,
  Share2,
  Users,
  MessageCircle,
  ExternalLink,
} from 'lucide-react';
import { fadeInUp, staggerContainer, glassCard, sectionPadding, containerMax } from '../utils/animations';

const socials = [
  {
    name: 'YouTube',
    icon: Video,
    url: 'https://www.youtube.com/@Tathastuics',
    stat: '1.36M+ Subscribers',
    color: 'text-red-500',
  },
  {
    name: 'Instagram',
    icon: Camera,
    url: 'https://www.instagram.com/tathastuics/',
    stat: 'Daily Updates',
    color: 'text-pink-500',
  },
  {
    name: 'Telegram',
    icon: Send,
    url: 'https://t.me/tathastubyTanuJain',
    stat: 'Free Resources',
    color: 'text-sky-400',
  },
  {
    name: 'Twitter / X',
    icon: Share2,
    url: 'https://x.com/Tathastuics',
    stat: 'News & Insights',
    color: 'text-white',
  },
  {
    name: 'Facebook',
    icon: Users,
    url: 'https://facebook.com/TathastuicsInfo',
    stat: 'Community',
    color: 'text-blue-500',
  },
  {
    name: 'WhatsApp Channel',
    icon: MessageCircle,
    url: 'https://whatsapp.com/channel/0029VaAYuWEHAdNUUiOT7A2U',
    stat: 'Join Channel',
    color: 'text-green-500',
  },
];

export default function SocialPresence() {
  return (
    <section id="social" className={`relative z-10 ${sectionPadding}`}>
      <div className={containerMax}>
        <motion.div
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="text-center"
        >
          <p className="text-sm font-medium uppercase tracking-widest text-[#c9a84c]">Connect</p>
          <h2 className="font-display mt-3 text-3xl font-bold text-white text-glow-gold sm:text-4xl">
            Social Presence
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-white/70">
            Join millions of aspirants learning across our platforms.
          </p>
        </motion.div>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
        >
          {socials.map(({ name, icon: Icon, url, stat, color }) => (
            <motion.a
              key={name}
              href={url}
              target="_blank"
              rel="noopener noreferrer"
              variants={fadeInUp}
              className={`${glassCard} group flex items-center gap-4 p-5`}
            >
              <div className={`flex h-12 w-12 items-center justify-center rounded-xl bg-white/5 ${color}`}>
                <Icon size={24} />
              </div>
              <div className="flex-1">
                <h3 className="font-semibold text-white group-hover:text-[#c9a84c] transition-colors">
                  {name}
                </h3>
                <p className="text-sm text-white/50">{stat}</p>
              </div>
              <ExternalLink size={16} className="text-white/30 group-hover:text-[#c9a84c]" />
            </motion.a>
          ))}
        </motion.div>

        <motion.p
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="mt-8 text-center text-sm text-white/50"
        >
          Official website:{' '}
          <a
            href="https://tathastuics.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#c9a84c] hover:underline"
          >
            tathastuics.com
          </a>
        </motion.p>
      </div>
    </section>
  );
}
