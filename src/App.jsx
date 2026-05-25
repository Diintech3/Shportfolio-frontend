import { useState } from 'react';
import BackgroundBlobs from './components/BackgroundBlobs';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Founder from './components/Founder';
import Courses from './components/Courses';
import Toppers from './components/Toppers';
import Testimonials from './components/Testimonials';
import Faculty from './components/Faculty';
import SocialPresence from './components/SocialPresence';
import CurrentAffairs from './components/CurrentAffairs';
import QuoteSlider from './components/QuoteSlider';
import FAQ from './components/FAQ';
import Contact from './components/Contact';
import Footer from './components/Footer';
import Chatbot from './components/Chatbot';
import LetsTalk from './components/LetsTalk';
import BackToTop from './components/BackToTop';

export default function App() {
  const [chatOpen, setChatOpen] = useState(false);

  return (
    <>
      <BackgroundBlobs />
      <Navbar />
      <main className="relative z-10">
        <Hero />
        <About />
        <Founder />
        <Courses />
        <Toppers />
        <Testimonials />
        <Faculty />
        <SocialPresence />
        <CurrentAffairs />
        <QuoteSlider />
        <FAQ />
        <Contact />
      </main>
      <Footer />
      <Chatbot externalOpen={chatOpen} onClose={() => setChatOpen(false)} />
      <LetsTalk onOpenChat={() => setChatOpen(true)} />
      <BackToTop />
    </>
  );
}
