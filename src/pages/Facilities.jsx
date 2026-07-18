import SectionHeader from '../components/SectionHeader';

const facilities = [
  { title: 'Library', description: 'A calm, inspiring space for reading, discovery, and research.' },
  { title: 'Science Lab', description: 'Hands-on experiments and inquiry-led scientific exploration.' },
  { title: 'Sports Arena', description: 'Fitness, recreation, and team-building opportunities.' },
  { title: 'Transport', description: 'Safe, well-managed transport services for daily convenience.' },
];

function Facilities() {
  return (
    <div>
      <section className="bg-gradient-to-r from-violet-600 to-fuchsia-500 px-4 py-20 text-white sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[1fr_0.9fr]">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-violet-100">Facilities</p>
            <h1 className="mt-4 max-w-3xl text-4xl font-black sm:text-5xl">Thoughtfully designed spaces that make learning feel inspiring and safe.</h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-violet-50">Our campus is equipped to support both academic excellence and wholesome child development.</p>
          </div>
          <div className="overflow-hidden rounded-[32px] border border-white/20 bg-white/10 p-3 shadow-2xl backdrop-blur">
            <img src="images/facality 2.jpeg" alt="School facilities and campus spaces" className="h-[300px] w-full rounded-[24px] object-cover" />
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <SectionHeader eyebrow="Campus Amenities" title="Facilities that support growth, wellness, and discovery" subtitle="Every space is intended to make the school experience richer and more engaging." />
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {facilities.map((facility) => (
            <div key={facility.title} className="rounded-[24px] border border-slate-200 bg-white p-6 shadow-soft">
              <h3 className="text-xl font-semibold text-slate-900">{facility.title}</h3>
              <p className="mt-3 leading-7 text-slate-600">{facility.description}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-4 sm:px-6 lg:px-8 lg:py-8">
        <div className="overflow-hidden rounded-[32px] border border-slate-200 bg-white p-3 shadow-soft">
          <img src="images/facallity.jpg" alt="School facilities and campus spaces" className="h-[320px] w-full rounded-[24px] object-cover" />
        </div>
      </section>
    </div>
  );
}

export default Facilities;
