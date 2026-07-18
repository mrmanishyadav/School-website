import { motion } from 'framer-motion';
import CountUp from 'react-countup';
import { ArrowRight, BookOpen, ShieldCheck, Sparkles, Trophy, Users, HeartHandshake } from 'lucide-react';
import SectionHeader from '../components/SectionHeader';
import InfoCard from '../components/InfoCard';
import HeroSlider from '../components/HeroSlider';

const highlights = [
  { title: 'Smart Learning', description: 'Interactive classrooms, digital labs, and adaptive teaching for every learner.', icon: <BookOpen size={20} />, accent: 'bg-sky-100 text-sky-700' },
  { title: 'Child Safe', description: 'A secure environment with wellness support and caring mentors around every child.', icon: <ShieldCheck size={20} />, accent: 'bg-emerald-100 text-emerald-700' },
  { title: 'Future Ready', description: 'STEM, creativity, communication, and leadership built into everyday learning.', icon: <Sparkles size={20} />, accent: 'bg-amber-100 text-amber-700' },
];

const stats = [
  { value: 2500, label: 'Happy Students' },
  { value: 150, label: 'Experienced Educators' },
  { value: 98, label: 'Average Success Rate' },
  { value: 25, label: 'Years of Excellence' },
];

const galleryPreview = ['/images/gallery 2.jpeg', '/images/galley 4.webp', '/images/gallary1.jpeg', '/images/campus 1.jpg'];
const newsItems = [
  { title: 'Student Achievement Day', image: '/images/best-day-my-year.jpg' },
  { title: 'Science Fair Success', image: '/images/labs 1.jpeg' },
  { title: 'Annual Sports Festival', image: '/images/sports.jpg' },
];
const events = [
  { title: 'Open House', date: '24 Jul' },
  { title: 'Inter-School Debate', date: '02 Aug' },
  { title: 'Cultural Fest', date: '18 Aug' },
];

function Home() {
  return (
    <div>
      <HeroSlider />

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-6 rounded-[32px] border border-slate-200 bg-white p-8 shadow-soft lg:grid-cols-4">
          {stats.map((stat) => (
            <div key={stat.label} className="text-center">
              <p className="text-3xl font-black text-primary sm:text-4xl">
                <CountUp end={stat.value} duration={2.5} />{stat.value === 98 ? '%' : ''}
              </p>
              <p className="mt-2 text-sm font-semibold uppercase tracking-[0.2em] text-slate-500">{stat.label}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-4 sm:px-6 lg:px-8 lg:py-8">
        <SectionHeader eyebrow="Why Choose Us" title="A premium learning environment built for curiosity and confidence" subtitle="Every detail of the school experience is designed to nurture joy, growth, and achievement." />
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {highlights.map((item) => (
            <InfoCard key={item.title} title={item.title} description={item.description} icon={item.icon} accent={item.accent} />
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8" id="campus-section">
        <div className="grid gap-8 rounded-[36px] bg-gradient-to-r from-slate-900 to-slate-800 p-8 text-white shadow-soft lg:grid-cols-[1fr_0.8fr] lg:p-12">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-sky-300">Principal's Message</p>
            <h2 className="mt-4 text-3xl font-bold sm:text-4xl">We believe every child deserves a joyful, enriching, and future-ready education.</h2>
            <p className="mt-6 text-lg leading-8 text-slate-300">At Bright Future School, our mission is to help children discover their strengths, build confidence, and grow into compassionate global citizens.</p>
          </div>
          <div className="rounded-[28px] border border-white/10 bg-white/10 p-6 backdrop-blur">
            <img src="/images/AMIT-KAPOOR.png" alt="Principal smiling with students" className="h-56 w-full rounded-[24px] object-cover" />
            <div className="mt-5 flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-amber-300 to-orange-400 font-semibold text-slate-900">PM</div>
              <div>
                <p className="font-semibold">Dr. Meera Kapoor</p>
                <p className="text-sm text-slate-300">Principal</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-4 sm:px-6 lg:px-8 lg:py-8">
        <SectionHeader eyebrow="Programs" title="A complete academic journey from early years to senior school" subtitle="Our curriculum is designed to balance strong foundations, creativity, values, and leadership." />
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {['Pre Primary', 'Primary', 'Middle', 'Senior'].map((stage, index) => (
            <div key={stage} className="rounded-[28px] border border-slate-200 bg-white p-6 shadow-soft">
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-primary/10 to-sky-100 text-primary">0{index + 1}</div>
              <h3 className="text-xl font-semibold text-slate-900">{stage}</h3>
              <p className="mt-3 leading-7 text-slate-600">A balanced program focused on curiosity, discipline, and skill-building for each age group.</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="rounded-[36px] border border-slate-200 bg-white p-8 shadow-soft lg:p-10">
            <SectionHeader eyebrow="Latest News" title="Fresh updates from campus life" subtitle="The latest stories, highlights, and announcements from our school community." />
            <div className="space-y-4">
              {newsItems.map((item) => (
                <div key={item.title} className="flex gap-4 rounded-[24px] border border-slate-200 p-4">
                  <img src={item.image} alt={item.title} className="h-20 w-24 rounded-2xl object-cover" />
                  <div>
                    <h3 className="font-semibold text-slate-900">{item.title}</h3>
                    <p className="mt-2 text-sm text-slate-600">Read about the recent achievements and events shaping our school life.</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="rounded-[36px] border border-slate-200 bg-white p-8 shadow-soft lg:p-10">
            <SectionHeader eyebrow="Upcoming Events" title="A thoughtful calendar of learning and celebration" subtitle="Join our campus moments and family-centred activities." />
            <div className="space-y-4">
              {events.map((event) => (
                <div key={event.title} className="flex items-center justify-between rounded-[20px] border border-slate-200 p-4">
                  <div>
                    <h3 className="font-semibold text-slate-900">{event.title}</h3>
                    <p className="text-sm text-slate-600">Family event and school community engagement</p>
                  </div>
                  <div className="rounded-full bg-sky-100 px-3 py-2 text-sm font-semibold text-sky-700">{event.date}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="rounded-[36px] border border-slate-200 bg-white p-8 shadow-soft lg:p-12">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <SectionHeader eyebrow="Campus Gallery" title="A glimpse into joyful school life" subtitle="Bright spaces, energetic classrooms, and celebration-filled moments across campus." />
            <a href="/gallery" className="inline-flex items-center gap-2 font-semibold text-primary">View Full Gallery <ArrowRight size={18} /></a>
          </div>
          <div className="mt-8 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {galleryPreview.map((image, index) => (
              <div key={image} className="overflow-hidden rounded-[24px] border border-slate-200">
                <img src={image} alt={`Campus gallery ${index + 1}`} className="h-48 w-full object-cover" />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 pb-20 sm:px-6 lg:px-8">
        <div className="rounded-[36px] bg-gradient-to-r from-primary to-sky-500 p-8 text-white shadow-soft lg:p-10">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.3em] text-sky-100">Admission CTA</p>
              <h2 className="mt-3 text-3xl font-bold sm:text-4xl">Give your child the start they deserve with a caring, future-ready school.</h2>
            </div>
            <a href="/admission" className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 font-semibold text-primary">Apply Now <ArrowRight size={18} /></a>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Home;
