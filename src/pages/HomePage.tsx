import React from 'react';
import { Link } from 'react-router-dom';
import { MessageCircle, Music2, Mic2, Drum, Sparkles, Users, CalendarCheck, ArrowRight, ShieldCheck } from 'lucide-react';
import { motion } from 'motion/react';

const WHATSAPP_NUMBER = '918210096412';
const enquiryMessage = encodeURIComponent(
  'Namaste राग & Rhythm Academy, I want to enquire about admission for Guitar / Vocal / Tabla classes. Please share course details, fees, timings, and enrollment process.'
);
const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${enquiryMessage}`;

export const HomePage: React.FC = () => {
  return (
    <main className="min-h-screen bg-[#FDFBF7] text-[#3D3A35]">
      <header className="sticky top-0 z-50 border-b border-[#E5E0D8] bg-[#FDFBF7]/90 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <Link to="/" className="flex items-center gap-3">
            <img src="/logo.png" alt="राग & Rhythm Academy" className="h-12 w-12 rounded-2xl object-cover border border-[#E5E0D8]" />
            <div>
              <p className="text-lg font-black leading-tight">राग & <span className="music-gradient-text">Rhythm</span></p>
              <p className="text-[10px] font-black uppercase tracking-[0.25em] text-[#7C756D]">Academy</p>
            </div>
          </Link>
          <nav className="hidden items-center gap-8 text-xs font-black uppercase tracking-widest text-[#7C756D] md:flex">
            <a href="#courses" className="hover:text-[#D4A373]">Courses</a>
            <a href="#features" className="hover:text-[#D4A373]">Why Us</a>
            <a href="#contact" className="hover:text-[#D4A373]">Contact</a>
          </nav>
          <Link to="/login" className="rounded-full bg-[#3D3A35] px-5 py-3 text-xs font-black uppercase tracking-widest text-[#FDFBF7] transition hover:bg-[#D4A373] hover:text-[#3D3A35]">
            Sign In
          </Link>
        </div>
      </header>

      <section className="relative overflow-hidden px-6 py-20 md:py-28">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_20%_10%,rgba(212,163,115,0.22),transparent_34%),radial-gradient(circle_at_85%_80%,rgba(90,90,64,0.15),transparent_35%)]" />
        <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[1.05fr_0.95fr]">
          <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.55 }}>
            <p className="mb-5 inline-flex rounded-full border border-[#E5E0D8] bg-[#EAE5DE]/55 px-4 py-2 text-[11px] font-black uppercase tracking-[0.25em] text-[#5A5A40]">
              Guitar • Tabla • Vocal
            </p>
            <h1 className="max-w-4xl text-5xl font-black tracking-[-0.06em] md:text-7xl">
              Learn music with warmth, discipline and <span className="music-gradient-text">Rhythm</span>.
            </h1>
            <p className="mt-6 max-w-2xl text-lg font-medium leading-8 text-[#7C756D]">
              राग & Rhythm Academy brings structured training for Guitar, Vocal and Tabla with guided practice, performance focus, and a calm academy experience.
            </p>
            <div className="mt-9 flex flex-col gap-4 sm:flex-row">
              <Link to="/login?mode=register" className="inline-flex items-center justify-center gap-3 rounded-2xl bg-[#D4A373] px-7 py-4 text-sm font-black uppercase tracking-widest text-[#3D3A35] shadow-xl shadow-[#D4A373]/20 transition hover:translate-y-[-2px]">
                Enroll Now <ArrowRight className="h-4 w-4" />
              </Link>
              <a href={whatsappUrl} target="_blank" rel="noreferrer" className="inline-flex items-center justify-center gap-3 rounded-2xl border border-[#E5E0D8] bg-[#EAE5DE]/70 px-7 py-4 text-sm font-black uppercase tracking-widest text-[#5A5A40] transition hover:bg-[#5A5A40] hover:text-[#FDFBF7]">
                <MessageCircle className="h-5 w-5" /> Enquire Via WhatsApp
              </a>
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.6 }} className="glass-card rounded-[42px] p-8 text-center">
            <img src="/logo.png" alt="राग & Rhythm Academy Logo" className="mx-auto w-full max-w-md rounded-[32px] object-cover shadow-2xl" />
          </motion.div>
        </div>
      </section>

      <section id="courses" className="px-6 py-16">
        <div className="mx-auto max-w-7xl">
          <div className="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p className="text-xs font-black uppercase tracking-[0.25em] text-[#D4A373]">Our Courses</p>
              <h2 className="mt-3 text-4xl font-black tracking-[-0.04em]">Choose your musical path</h2>
            </div>
            <p className="max-w-xl text-[#7C756D]">Beginner-friendly and performance-oriented learning for students who want practical musical growth.</p>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            <CourseCard icon={<Music2 />} title="Guitar" text="Chords, strumming, scales, songs and performance-ready practice." />
            <CourseCard icon={<Mic2 />} title="Vocal" text="Voice culture, pitch, rhythm, breathing, songs and stage confidence." />
            <CourseCard icon={<Drum />} title="Tabla" text="Taal, bol, hand technique, tempo control and classical rhythm basics." />
          </div>
        </div>
      </section>

      <section id="features" className="px-6 py-16">
        <div className="mx-auto grid max-w-7xl gap-6 md:grid-cols-3">
          <Feature icon={<Users />} title="Personal Guidance" text="Student-focused learning with teacher support and progress tracking." />
          <Feature icon={<CalendarCheck />} title="Structured Classes" text="Clear schedules, practice plans and academy-level discipline." />
          <Feature icon={<Sparkles />} title="Premium Experience" text="Warm, minimal interface designed for an organic acoustic academy feel." />
        </div>
      </section>

      <section id="contact" className="px-6 py-16">
        <div className="mx-auto max-w-7xl rounded-[42px] border border-[#E5E0D8] bg-[#EAE5DE]/55 p-8 md:p-12">
          <div className="grid gap-8 md:grid-cols-[1fr_auto] md:items-center">
            <div>
              <p className="mb-3 flex items-center gap-2 text-xs font-black uppercase tracking-[0.25em] text-[#5A5A40]"><ShieldCheck className="h-4 w-4" /> Admission Enquiry</p>
              <h2 className="text-4xl font-black tracking-[-0.04em]">Ready to start learning?</h2>
              <p className="mt-3 text-[#7C756D]">Enroll online or send a WhatsApp enquiry for fees, batches and admission details.</p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row">
              <Link to="/login?mode=register" className="rounded-2xl bg-[#D4A373] px-7 py-4 text-center text-xs font-black uppercase tracking-widest text-[#3D3A35]">Enroll</Link>
              <a href={whatsappUrl} target="_blank" rel="noreferrer" className="rounded-2xl bg-[#5A5A40] px-7 py-4 text-center text-xs font-black uppercase tracking-widest text-[#FDFBF7]">WhatsApp</a>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};

const CourseCard = ({ icon, title, text }: { icon: React.ReactNode; title: string; text: string }) => (
  <div className="rounded-[32px] border border-[#E5E0D8] bg-[#FDFBF7]/80 p-7 shadow-[0_16px_40px_rgba(61,58,53,0.07)] transition hover:-translate-y-1 hover:bg-[#EAE5DE]/45">
    <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#D4A373]/20 text-[#5A5A40]">{icon}</div>
    <h3 className="text-2xl font-black">{title}</h3>
    <p className="mt-3 leading-7 text-[#7C756D]">{text}</p>
  </div>
);

const Feature = ({ icon, title, text }: { icon: React.ReactNode; title: string; text: string }) => (
  <div className="rounded-[30px] border border-[#E5E0D8] bg-[#EAE5DE]/45 p-7">
    <div className="mb-5 text-[#D4A373]">{icon}</div>
    <h3 className="text-xl font-black">{title}</h3>
    <p className="mt-2 leading-7 text-[#7C756D]">{text}</p>
  </div>
);
