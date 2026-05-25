import { useState } from 'react';
import { motion } from 'framer-motion';
import { MapPin, Phone, Mail, Send } from 'lucide-react';
import { fadeInUp, glassCard, sectionPadding, containerMax } from '../utils/animations';
import { images, WHATSAPP_URL } from '../constants/images';

const offices = [
  {
    city: 'Delhi',
    address:
      'Plot No.B 22, Bada Bazar Road, Old Rajinder Nagar, New Delhi-110060',
    image: images.campus,
  },
  {
    city: 'Greater Noida',
    address: 'Plot No 41, Knowledge Park I, Greater Noida, UP-201310',
    image: images.gurukulGn,
  },
];

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setForm({ name: '', email: '', phone: '', message: '' });
    setTimeout(() => setSubmitted(false), 4000);
  };

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  return (
    <section id="contact" className={`relative z-10 ${sectionPadding}`}>
      <div className={containerMax}>
        <motion.div
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="text-center"
        >
          <p className="text-sm font-medium uppercase tracking-widest text-[#c9a84c]">Get In Touch</p>
          <h2 className="font-display mt-3 text-3xl font-bold text-white text-glow-gold sm:text-4xl">
            Contact Us
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-white/70">
            Book counseling, enquire about courses, or visit our centers.
          </p>
        </motion.div>

        <div className="mt-14 grid gap-10 lg:grid-cols-2">
          <motion.form
            variants={fadeInUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            onSubmit={handleSubmit}
            className={`${glassCard} space-y-5 p-8`}
          >
            <div>
              <label htmlFor="name" className="mb-2 block text-sm text-white/70">
                Full Name
              </label>
              <input
                id="name"
                name="name"
                type="text"
                required
                value={form.name}
                onChange={handleChange}
                className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-white outline-none transition-colors focus:border-[#c9a84c]/50"
                placeholder="Your name"
              />
            </div>
            <div>
              <label htmlFor="email" className="mb-2 block text-sm text-white/70">
                Email
              </label>
              <input
                id="email"
                name="email"
                type="email"
                required
                value={form.email}
                onChange={handleChange}
                className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-white outline-none transition-colors focus:border-[#c9a84c]/50"
                placeholder="you@email.com"
              />
            </div>
            <div>
              <label htmlFor="phone" className="mb-2 block text-sm text-white/70">
                Phone
              </label>
              <input
                id="phone"
                name="phone"
                type="tel"
                required
                value={form.phone}
                onChange={handleChange}
                className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-white outline-none transition-colors focus:border-[#c9a84c]/50"
                placeholder="+91 XXXXX XXXXX"
              />
            </div>
            <div>
              <label htmlFor="message" className="mb-2 block text-sm text-white/70">
                Message
              </label>
              <textarea
                id="message"
                name="message"
                required
                rows={4}
                value={form.message}
                onChange={handleChange}
                className="w-full resize-none rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-white outline-none transition-colors focus:border-[#c9a84c]/50"
                placeholder="Tell us about your preparation goals..."
              />
            </div>
            <button
              type="submit"
              className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#c9a84c] py-3.5 font-semibold text-[#0a0a0a] transition-transform hover:scale-[1.02] glow-gold"
            >
              <Send size={18} />
              Send Inquiry
            </button>
            {submitted && (
              <p className="text-center text-sm text-[#c9a84c]">
                Thank you! We will contact you shortly.
              </p>
            )}
          </motion.form>

          <motion.div
            variants={fadeInUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="space-y-6"
          >
            {offices.map((office) => (
              <article key={office.city} className={`${glassCard} overflow-hidden p-0`}>
                <img
                  src={office.image}
                  alt={`Tathastu ICS ${office.city}`}
                  className="h-36 w-full object-cover"
                />
                <div className="flex gap-4 p-6">
                  <MapPin className="shrink-0 text-[#c9a84c]" size={24} />
                  <div>
                    <h3 className="font-display font-semibold text-[#c9a84c]">{office.city}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-white/70">{office.address}</p>
                  </div>
                </div>
              </article>
            ))}

            <article className={`${glassCard} flex gap-4 p-6`}>
              <Phone className="shrink-0 text-[#c9a84c]" size={24} />
              <div>
                <h3 className="font-display font-semibold text-white">Phone</h3>
                <p className="mt-2 space-y-1 text-sm text-white/70">
                  <a href="tel:9560300770" className="block hover:text-[#c9a84c]">
                    9560300770 (Primary)
                  </a>
                  <a href="tel:8010000433" className="block hover:text-[#c9a84c]">
                    8010000433
                  </a>
                  <a
                    href={WHATSAPP_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block pt-1 text-[#c9a84c] hover:underline"
                  >
                    Chat on WhatsApp →
                  </a>
                </p>
              </div>
            </article>

            <article className={`${glassCard} flex gap-4 p-6`}>
              <Mail className="shrink-0 text-[#c9a84c]" size={24} />
              <div>
                <h3 className="font-display font-semibold text-white">Email</h3>
                <a
                  href="mailto:enquiry@tathastuics.com"
                  className="mt-2 block text-sm text-white/70 hover:text-[#c9a84c]"
                >
                  enquiry@tathastuics.com
                </a>
              </div>
            </article>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
