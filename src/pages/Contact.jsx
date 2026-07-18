import { Mail, Phone, MessageCircle, MapPin, Clock3 } from 'lucide-react';
import SectionHeader from '../components/SectionHeader';

function Contact() {
  return (
    <div>
      <section className="bg-gradient-to-r from-primary to-slate-700 px-4 py-20 text-white sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[1fr_0.9fr]">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-sky-100">Contact</p>
            <h1 className="mt-4 max-w-3xl text-4xl font-black sm:text-5xl">Connect with our admissions and support team anytime.</h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-100">We are always available for campus visits, enquiries, and parent guidance.</p>
          </div>
          <div className="overflow-hidden rounded-[32px] border border-white/20 bg-white/10 p-3 shadow-2xl backdrop-blur">
            <img src="/images/blog3.jpg" alt="Campus contact and communication" className="h-[300px] w-full rounded-[24px] object-cover" />
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-[0.95fr_1.05fr]">
          <div className="space-y-6">
            <SectionHeader eyebrow="Visit or Reach Out" title="We would love to hear from you" subtitle="Whether you are enquiring about admissions, visiting campus, or seeking support, our team is ready to assist." />
            <div className="rounded-[28px] border border-slate-200 bg-white p-7 shadow-soft">
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <div className="rounded-2xl bg-sky-100 p-2 text-sky-700"><MapPin size={18} /></div>
                  <div>
                    <p className="font-semibold text-slate-900">Campus Address</p>
                    <p className="mt-1 text-slate-600">112 Green Valley Road, Sector 15, Noida</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="rounded-2xl bg-emerald-100 p-2 text-emerald-700"><Phone size={18} /></div>
                  <div>
                    <p className="font-semibold text-slate-900">Call Us</p>
                    <p className="mt-1 text-slate-600">+91 98765 43210</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="rounded-2xl bg-amber-100 p-2 text-amber-700"><Mail size={18} /></div>
                  <div>
                    <p className="font-semibold text-slate-900">Email</p>
                    <p className="mt-1 text-slate-600">admissions@brightfuture.edu</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="rounded-2xl bg-violet-100 p-2 text-violet-700"><Clock3 size={18} /></div>
                  <div>
                    <p className="font-semibold text-slate-900">Office Hours</p>
                    <p className="mt-1 text-slate-600">Mon to Sat • 8:00 AM to 4:00 PM</p>
                  </div>
                </div>
              </div>
            </div>
            <a href="https://wa.me/919876543210" className="inline-flex items-center gap-2 rounded-full bg-emerald-500 px-5 py-3 font-semibold text-white shadow-lg shadow-emerald-200"><MessageCircle size={18} /> Chat on WhatsApp</a>
          </div>

          <div className="rounded-[32px] border border-slate-200 bg-white p-7 shadow-soft">
            <form className="space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <input className="rounded-2xl border border-slate-200 px-4 py-3 outline-none" placeholder="Your Name" />
                <input className="rounded-2xl border border-slate-200 px-4 py-3 outline-none" placeholder="Email Address" />
              </div>
              <input className="w-full rounded-2xl border border-slate-200 px-4 py-3 outline-none" placeholder="Phone Number" />
              <textarea className="min-h-[140px] w-full rounded-2xl border border-slate-200 px-4 py-3 outline-none" placeholder="How can we help?" />
              <button className="rounded-full bg-gradient-to-r from-primary to-sky px-5 py-3 font-semibold text-white">Send Message</button>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Contact;
