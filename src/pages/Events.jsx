import SectionHeader from '../components/SectionHeader';

const events = [
  { title: 'Open House & Campus Visit', date: '24 Jul', image: '/images/hero-2.jpg', description: 'Parents can explore classrooms, facilities, and meet our educators.' },
  { title: 'Inter-School Debate Championship', date: '02 Aug', image: '/images/performing-arts.jpg', description: 'A lively platform for young voices to develop confidence and articulation.' },
  { title: 'Annual Cultural Fest', date: '18 Aug', image: '/images/sports.jpg', description: 'Music, dance, performances, and community celebration on one stage.' },
];

function Events() {
  return (
    <div>
      <section className="bg-gradient-to-r from-amber-500 to-orange-500 px-4 py-20 text-white sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[1fr_0.9fr]">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-amber-100">Events</p>
            <h1 className="mt-4 max-w-3xl text-4xl font-black sm:text-5xl">Celebrations, learning experiences, and memorable community moments.</h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-amber-50">Our school calendar is full of experiences that strengthen friendship, confidence, and cultural connection.</p>
          </div>
          <div className="overflow-hidden rounded-[32px] border border-white/20 bg-white/10 p-3 shadow-2xl backdrop-blur">
            <img src="/images/best-day-my-year.jpg" alt="Students enjoying a celebration event" className="h-[300px] w-full rounded-[24px] object-cover" />
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <SectionHeader eyebrow="Upcoming Highlights" title="A vibrant calendar of school events" subtitle="From academic competitions to cultural celebrations, there is always something exciting happening." />
        <div className="mt-8 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {events.map((event) => (
            <div key={event.title} className="overflow-hidden rounded-[28px] border border-slate-200 bg-white shadow-soft">
              <img src="images/galley 5.jpeg" alt={event.title} className="h-48 w-full object-cover" />
              <div className="p-6">
                <div className="inline-flex rounded-full bg-amber-100 px-3 py-1 text-sm font-semibold text-amber-700">{event.date}</div>
                <h3 className="mt-4 text-xl font-semibold text-slate-900">{event.title}</h3>
                <p className="mt-3 text-slate-600">{event.description}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

export default Events;
