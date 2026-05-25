import {
  Video,
  Camera,
  Send,
  Share2,
  Users,
  MessageCircle,
} from 'lucide-react';
import { images } from '../constants/images';

const quickLinks = [
  { label: 'About', href: '#about' },
  { label: 'Founder', href: '#founder' },
  { label: 'Courses', href: '#courses' },
  { label: 'Toppers', href: '#toppers' },
  { label: 'Faculty', href: '#faculty' },
  { label: 'FAQ', href: '#faq' },
  { label: 'Contact', href: '#contact' },
];

const socials = [
  { icon: Video, href: 'https://www.youtube.com/@Tathastuics', label: 'YouTube' },
  { icon: Camera, href: 'https://www.instagram.com/tathastuics/', label: 'Instagram' },
  { icon: Send, href: 'https://t.me/tathastubyTanuJain', label: 'Telegram' },
  { icon: Share2, href: 'https://x.com/Tathastuics', label: 'Twitter' },
  { icon: Users, href: 'https://facebook.com/TathastuicsInfo', label: 'Facebook' },
  {
    icon: MessageCircle,
    href: 'https://whatsapp.com/channel/0029VaAYuWEHAdNUUiOT7A2U',
    label: 'WhatsApp',
  },
];

export default function Footer() {
  return (
    <footer className="relative z-10 border-t border-white/10 bg-[#0a0a0a]">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-12 md:grid-cols-3">
          <div>
            <a href="#" className="flex items-center gap-3">
              <img
                src={images.logo}
                alt="Tathastu ICS"
                className="h-14 w-14 rounded-full object-cover"
              />
              <span className="font-display text-2xl font-bold text-[#c9a84c]">Tathastu ICS</span>
            </a>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-white/60">
              India&apos;s Premium UPSC Mentorship Platform — Guiding aspirants with strategy,
              mentorship & real civil service experience.
            </p>
            <a
              href="https://tathastuics.com"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 inline-block text-sm text-[#c9a84c] hover:underline"
            >
              tathastuics.com
            </a>
          </div>

          <div>
            <h3 className="font-display text-sm font-semibold uppercase tracking-wider text-white">
              Quick Links
            </h3>
            <ul className="mt-4 space-y-2">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-white/60 transition-colors hover:text-[#c9a84c]"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-display text-sm font-semibold uppercase tracking-wider text-white">
              Follow Us
            </h3>
            <div className="mt-4 flex flex-wrap gap-3">
              {socials.map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white/70 transition-all hover:border-[#c9a84c]/50 hover:text-[#c9a84c]"
                >
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-12 border-t border-white/10 pt-8 text-center text-sm text-white/40">
          © {new Date().getFullYear()} Tathastu ICS. All rights reserved. Founded by Dr. Tanu Jain.
        </div>
      </div>
    </footer>
  );
}
