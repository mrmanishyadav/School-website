import { useState } from 'react';
import { Download, Phone, Mail, MessageCircle } from 'lucide-react';
import SectionHeader from '../components/SectionHeader';

const faqItems = [
  { question: 'When does the admission cycle begin?', answer: 'Admissions open throughout the year and are processed on a rolling basis depending on class availability.' },
  { question: 'Do you offer transport?', answer: 'Yes, our buses cover major nearby routes with trained staff and regular monitoring.' },
  { question: 'How can I schedule a campus visit?', answer: 'You can call us or use the contact form and our team will arrange a visit for you.' },
];

function Admission() {
  const [form, setForm] = useState({
    studentName: '',
    fatherName: '',
    motherName: '',
    dob: '',
    gender: '',
    className: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    state: '',
    previousSchool: '',
    message: '',
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const payload = { ...form };
    try {
      const response = await fetch('/api/admissions', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      if (response.ok) {
        alert('Admission form submitted successfully.');
        setForm({
          studentName: '',
          fatherName: '',
          motherName: '',
          dob: '',
          gender: '',
          className: '',
          email: '',
          phone: '',
          address: '',
          city: '',
          state: '',
          previousSchool: '',
          message: '',
        });
      }
    } catch (error) {
      alert('Submission failed. Please try again.');
    }
  };

  return (
    <div>
      <section className="bg-gradient-to-r from-emerald-600 to-green-500 px-4 py-20 text-white sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[1fr_0.9fr]">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-emerald-100">Admissions</p>
            <h1 className="mt-4 max-w-3xl text-4xl font-black sm:text-5xl">Begin your child’s bright future with a simple and guided admission journey.</h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-emerald-50">We make the admission journey warm, transparent, and easy for families from first enquiry to final enrollment.</p>
          </div>
          <div className="overflow-hidden rounded-[32px] border border-white/20 bg-white/10 p-3 shadow-2xl backdrop-blur">
            <img src="/images/blog4.jpg" alt="Students smiling during school activity" className="h-[300px] w-full rounded-[24px] object-cover" />
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <SectionHeader eyebrow="How It Works" title="A smooth admission experience for families" subtitle="From enquiry to enrollment, we guide you at every step with care and clarity." />
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {['Submit enquiry', 'Schedule interaction', 'Complete documents', 'Secure admission'].map((step, index) => (
            <div key={step} className="rounded-[24px] border border-slate-200 bg-white p-6 shadow-soft">
              <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-full bg-primary text-sm font-bold text-white">0{index + 1}</div>
              <h3 className="text-xl font-semibold text-slate-900">{step}</h3>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-4 sm:px-6 lg:px-8 lg:py-8">
        <div className="grid gap-8 lg:grid-cols-[0.95fr_1.05fr]">
          <div className="rounded-[32px] border border-slate-200 bg-white p-8 shadow-soft">
            <h3 className="text-2xl font-semibold text-slate-900">Eligibility & Documents</h3>
            <p className="mt-3 leading-8 text-slate-600">Children between the age groups of early years to senior classes may apply. Required documents include birth certificate, passport-size photographs, previous school records, and address proof.</p>
            <div className="mt-6 rounded-[24px] bg-slate-50 p-6">
              <h4 className="font-semibold text-slate-900">Fee Information</h4>
              <p className="mt-3 text-slate-600">Admission fees and tuition details are shared during the counseling stage after the application is reviewed.</p>
            </div>
            <img src="/images/medium-shot-smiley-kids-posing-together.jpg" alt="Happy children posing together" className="mt-6 h-60 w-full rounded-[24px] object-cover" />
          </div>
          <div className="rounded-[32px] border border-slate-200 bg-white p-8 shadow-soft">
            <h3 className="text-2xl font-semibold text-slate-900">Apply Now</h3>
            <form className="mt-6 grid gap-4" onSubmit={handleSubmit}>
              <input className="rounded-2xl border border-slate-200 px-4 py-3 outline-none" name="studentName" value={form.studentName} onChange={handleChange} placeholder="Student Name" required />
              <div className="grid gap-4 sm:grid-cols-2">
                <input className="rounded-2xl border border-slate-200 px-4 py-3 outline-none" name="fatherName" value={form.fatherName} onChange={handleChange} placeholder="Father Name" />
                <input className="rounded-2xl border border-slate-200 px-4 py-3 outline-none" name="motherName" value={form.motherName} onChange={handleChange} placeholder="Mother Name" />
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <input className="rounded-2xl border border-slate-200 px-4 py-3 outline-none" name="dob" value={form.dob} onChange={handleChange} type="date" />
                <select className="rounded-2xl border border-slate-200 px-4 py-3 outline-none" name="gender" value={form.gender} onChange={handleChange}>
                  <option value="">Select Gender</option>
                  <option value="Male">Male</option>
                  <option value="Female">Female</option>
                  <option value="Other">Other</option>
                </select>
              </div>
              <input className="rounded-2xl border border-slate-200 px-4 py-3 outline-none" name="className" value={form.className} onChange={handleChange} placeholder="Class Applying For" />
              <div className="grid gap-4 sm:grid-cols-2">
                <input className="rounded-2xl border border-slate-200 px-4 py-3 outline-none" name="email" value={form.email} onChange={handleChange} type="email" placeholder="Email" required />
                <input className="rounded-2xl border border-slate-200 px-4 py-3 outline-none" name="phone" value={form.phone} onChange={handleChange} placeholder="Phone" required />
              </div>
              <input className="rounded-2xl border border-slate-200 px-4 py-3 outline-none" name="address" value={form.address} onChange={handleChange} placeholder="Address" />
              <div className="grid gap-4 sm:grid-cols-2">
                <input className="rounded-2xl border border-slate-200 px-4 py-3 outline-none" name="city" value={form.city} onChange={handleChange} placeholder="City" />
                <input className="rounded-2xl border border-slate-200 px-4 py-3 outline-none" name="state" value={form.state} onChange={handleChange} placeholder="State" />
              </div>
              <input className="rounded-2xl border border-slate-200 px-4 py-3 outline-none" name="previousSchool" value={form.previousSchool} onChange={handleChange} placeholder="Previous School" />
              <textarea className="min-h-[120px] rounded-2xl border border-slate-200 px-4 py-3 outline-none" name="message" value={form.message} onChange={handleChange} placeholder="Message" />
              <button className="rounded-full bg-primary px-5 py-3 font-semibold text-white">Submit Admission Form</button>
            </form>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-[1fr_0.9fr]">
          <div className="rounded-[32px] border border-slate-200 bg-white p-8 shadow-soft">
            <SectionHeader eyebrow="FAQ" title="Frequently asked questions" subtitle="Everything parents usually ask before applying." />
            <div className="space-y-4">
              {faqItems.map((item) => (
                <div key={item.question} className="rounded-[20px] border border-slate-200 p-5">
                  <h4 className="font-semibold text-slate-900">{item.question}</h4>
                  <p className="mt-2 text-slate-600">{item.answer}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="rounded-[32px] border border-slate-200 bg-white p-8 shadow-soft">
            <h3 className="text-2xl font-semibold text-slate-900">Download Brochure</h3>
            <p className="mt-3 leading-8 text-slate-600">Get our admission brochure and overview booklet for the 2026–27 academic year.</p>
            <button className="mt-6 inline-flex items-center gap-2 rounded-full bg-slate-900 px-5 py-3 font-semibold text-white"><Download size={18} /> Download PDF</button>
            <div className="mt-8 space-y-4 text-slate-600">
              <div className="flex items-center gap-3"><Phone size={18} className="text-primary" /> +91 98765 43210</div>
              <div className="flex items-center gap-3"><Mail size={18} className="text-primary" /> admissions@brightfuture.edu</div>
              <div className="flex items-center gap-3"><MessageCircle size={18} className="text-primary" /> Chat with us on WhatsApp</div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Admission;
