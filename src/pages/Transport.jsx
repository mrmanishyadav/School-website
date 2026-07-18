import SectionHeader from '../components/SectionHeader';

const transportPoints = [
  'GPS-enabled school buses with live tracking',
  'Trained conductors and regular safety checks',
  'Doorstep pickup and drop services for nearby areas',
];

function Transport() {
  return (
    <div>
      <section className="bg-gradient-to-r from-slate-700 to-slate-900 px-4 py-20 text-white sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[1fr_0.9fr]">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-slate-300">Transport</p>
            <h1 className="mt-4 max-w-3xl text-4xl font-black sm:text-5xl">Safe and reliable transport for every child’s daily journey.</h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-300">Our transport services are planned to offer dependable route coverage and comfort every day.</p>
          </div>
          <div className="overflow-hidden rounded-[32px] border border-white/20 bg-white/10 p-3 shadow-2xl backdrop-blur">
            <img src="images/bus 2.jpeg" alt="Students traveling and enjoying school transport" className="h-[300px] w-full rounded-[24px] object-cover" />
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-[1fr_0.8fr]">
          <div>
            <SectionHeader eyebrow="Safe Travel" title="Comfortable transport designed around student wellbeing" subtitle="Our transport services are planned to offer dependable route coverage and comfort every day." />
            <div className="grid gap-4 md:grid-cols-3">
              {transportPoints.map((point) => (
                <div key={point} className="rounded-[24px] border border-slate-200 bg-white p-5 shadow-soft">
                  <p className="leading-7 text-slate-600">{point}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="overflow-hidden rounded-[32px] border border-slate-200 bg-white p-3 shadow-soft">
            <img src="/images/bus 1.jpeg" alt="School transport and student life" className="h-[320px] w-full rounded-[24px] object-cover" />
          </div>
        </div>
      </section>
    </div>
  );
}

export default Transport;
