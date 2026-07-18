import SectionHeader from '../components/SectionHeader';

const downloads = [
  { title: 'Prospectus', description: 'School overview and program details' },
  { title: 'Admission Form', description: 'Printable enrollment form' },
  { title: 'Parent Handbook', description: 'Policies and school guidelines' },
];

function Downloads() {
  return (
    <div>
      <section className="bg-gradient-to-r from-primary to-sky-500 px-4 py-20 text-white sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-sky-100">Downloads</p>
          <h1 className="mt-4 max-w-3xl text-4xl font-black sm:text-5xl">Download important school documents in a single place.</h1>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <SectionHeader eyebrow="Resources" title="Useful documents for families and visitors" subtitle="Access brochures, admission materials, and school policy documents." />
        <div className="grid gap-6 md:grid-cols-3">
          {downloads.map((item) => (
            <div key={item.title} className="rounded-[24px] border border-slate-200 bg-white p-7 shadow-soft">
              <h3 className="text-xl font-semibold text-slate-900">{item.title}</h3>
              <p className="mt-3 leading-7 text-slate-600">{item.description}</p>
              <button className="mt-5 rounded-full bg-primary px-4 py-2 text-sm font-semibold text-white">Download</button>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

export default Downloads;
