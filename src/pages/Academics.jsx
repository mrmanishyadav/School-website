import SectionHeader from '../components/SectionHeader';

const programs = [
  { title: 'Pre Primary', description: 'Joyful discovery, language growth, arts, and social development.', color: 'from-violet-100 to-fuchsia-100' },
  { title: 'Primary', description: 'Strong academic foundations with inquiry-based and experiential learning.', color: 'from-emerald-100 to-green-100' },
  { title: 'Middle', description: 'Critical thinking, collaboration, and deeper subject mastery.', color: 'from-amber-100 to-yellow-100' },
  { title: 'Senior', description: 'College-ready academics, leadership, and future pathway guidance.', color: 'from-violet-100 to-fuchsia-100' },
];

const enrichments = [
  { title: 'Smart Classes', description: 'Digital teaching methods that bring lessons to life.' },
  { title: 'Labs', description: 'Science and innovation spaces for practical learning.' },
  { title: 'Library', description: 'Reading, reflection, and research in a calm environment.' },
  { title: 'Sports', description: 'Physical development, teamwork, and confidence-building.' },
];

function Academics() {
  return (
    <div>
      <section className="bg-gradient-to-r from-slate-900 to-slate-800 px-4 py-20 text-white sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[1fr_0.9fr]">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-sky-300">Academics</p>
            <h1 className="mt-4 max-w-3xl text-4xl font-black sm:text-5xl">Curriculum and learning experiences designed for every stage of growth.</h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-300">Our academic plan balances strong fundamentals, technology, creativity, and real-world readiness for every child.</p>
          </div>
          <div className="overflow-hidden rounded-[32px] border border-white/20 bg-white/10 p-3 shadow-2xl backdrop-blur">
            <img src="/images/confident-teacher-explaining-lesson-pupils.jpg" alt="Students learning in a vibrant classroom" className="h-[320px] w-full rounded-[24px] object-cover" />
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <SectionHeader eyebrow="Learning Pathways" title="A progressive academic journey from foundation to excellence" subtitle="We combine academic strength with skill development, values, and real-world relevance." />
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {programs.map((program) => (
            <div key={program.title} className="rounded-[28px] border border-slate-200 bg-white p-6 shadow-soft">
              <div className={`mb-4 h-2 rounded-full bg-gradient-to-r ${program.color}`} />
              <h3 className="text-xl font-semibold text-slate-900">{program.title}</h3>
              <p className="mt-3 leading-7 text-slate-600">{program.description}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-4 sm:px-6 lg:px-8 lg:py-8">
        <div className="rounded-[32px] border border-slate-200 bg-white p-8 shadow-soft lg:p-10">
          <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
            <div>
              <h3 className="text-2xl font-semibold text-slate-900">A balanced approach to learning</h3>
              <p className="mt-4 leading-8 text-slate-600">Our academics are built around inquiry, values, collaboration, and personalized support so every student can thrive at their pace.</p>
            </div>
            <div className="grid gap-4 md:grid-cols-2">
              {enrichments.map((item) => (
                <div key={item.title} className="rounded-[24px] border border-slate-200 bg-slate-50 p-5">
                  <h4 className="font-semibold text-slate-900">{item.title}</h4>
                  <p className="mt-2 text-sm leading-7 text-slate-600">{item.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Academics;
