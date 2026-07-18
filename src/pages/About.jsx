import SectionHeader from '../components/SectionHeader';

const values = ['Excellence', 'Integrity', 'Innovation', 'Compassion'];
const timeline = [
  { year: '2000', title: 'Founded as a small preschool in the city', description: 'A focused vision for nurturing bright young minds with care and purpose.' },
  { year: '2008', title: 'Expanded to full K-12 education', description: 'The school grew its academic footprint while strengthening values-led learning.' },
  { year: '2017', title: 'Introduced future-ready STEM and digital learning', description: 'New labs, smart spaces, and innovation-driven programs were added.' },
  { year: '2025', title: 'Recognized for academic excellence and student wellbeing', description: 'The school continues to thrive as a trusted premium education institution.' },
];

function About() {
  return (
    <div className="bg-base">
      <section className="bg-gradient-to-r from-primary to-sky-600 px-4 py-20 text-white sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-sky-100">About Our School</p>
            <h1 className="mt-4 max-w-3xl text-4xl font-black sm:text-5xl">A warm and ambitious institution shaping confident, compassionate learners.</h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-100">Since our founding, Bright Future School has blended academic rigor with creativity, care, and innovation to create a vibrant learning community.</p>
          </div>
          <div className="overflow-hidden rounded-[32px] border border-white/20 bg-white/10 p-3 shadow-2xl backdrop-blur">
            <img src="/images/about1.jpeg" alt="Bright classroom with students learning" className="h-[320px] w-full rounded-[24px] object-cover" />
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-[1fr_0.95fr]">
          <div>
            <SectionHeader eyebrow="Our Story" title="Built on values that inspire excellence" subtitle="We believe that strong foundations in character, curiosity, and community create the best future for children." />
            <p className="text-lg leading-8 text-slate-600">Bright Future School was created to offer a child-centered education where learning feels joyful, meaningful, and inspiring. Our approach integrates academic depth, wellness, leadership, and technology to prepare students for life beyond the classroom.</p>
          </div>
          <div className="rounded-[32px] border border-slate-200 bg-white p-6 shadow-soft">
            <img src="/images/confident-teacher-explaining-lesson-pupils.jpg" alt="Teacher engaging students in class" className="h-60 w-full rounded-[24px] object-cover" />
            <div className="mt-4 rounded-[20px] bg-sky-50 p-4 text-slate-700">
              <p className="font-semibold text-slate-900">Student-first philosophy</p>
              <p className="mt-2 text-sm leading-7">Every program is designed to support personal growth, confidence, and joyful discovery.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-4 sm:px-6 lg:px-8 lg:py-8">
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {values.map((value) => (
            <div key={value} className="rounded-[24px] border border-slate-200 bg-white p-6 text-center shadow-soft">
              <h3 className="text-xl font-semibold text-slate-900">{value}</h3>
              <p className="mt-3 text-slate-600">A guiding principle that shapes our educational philosophy and daily practice.</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <SectionHeader eyebrow="Milestones" title="A journey of growth, excellence, and care" subtitle="The school’s evolution reflects a steady commitment to quality and innovation." />
        <div className="grid gap-6 md:grid-cols-2">
          {timeline.map((item) => (
            <div key={item.year} className="rounded-[24px] border border-slate-200 bg-white p-7 shadow-soft">
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-primary">{item.year}</p>
              <h3 className="mt-3 text-xl font-semibold text-slate-900">{item.title}</h3>
              <p className="mt-3 leading-7 text-slate-600">{item.description}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

export default About;
