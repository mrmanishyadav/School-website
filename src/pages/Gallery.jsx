import SectionHeader from '../components/SectionHeader';

const galleryImages = [
  '/images/gallary1.jpeg',
  '/images/gallery 2.jpeg',
  '/images/medium-shot-smiley-kids-posing-together.jpg',
  '/images/performing-arts.jpg',
  '/images/sports.jpg',
  '/images/best-day-my-year.jpg',
  '/images/students-knowing-right-answer.jpg',
  '/images/confident-teacher-explaining-lesson-pupils.jpg',
];

function Gallery() {
  return (
    <div>
      <section className="bg-gradient-to-r from-primary to-sky-500 px-4 py-20 text-white sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[1fr_0.9fr]">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-sky-100">Gallery</p>
            <h1 className="mt-4 max-w-3xl text-4xl font-black sm:text-5xl">A curated view of campus life, learning, and celebration.</h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-100">Every image reflects the vibrancy of our classrooms, activities, and school community.</p>
          </div>
          <div className="overflow-hidden rounded-[32px] border border-white/20 bg-white/10 p-3 shadow-2xl backdrop-blur">
            <img src="/images/gallary 9.jpg" alt="Students enjoying school life" className="h-[300px] w-full rounded-[24px] object-cover" />
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <SectionHeader eyebrow="Moments" title="Campus highlights and joyful experiences" subtitle="Our gallery captures the energy, care, and creativity that define school life every day." />
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {galleryImages.map((image, index) => (
            <div key={image} className="overflow-hidden rounded-[24px] border border-slate-200 bg-white p-2 shadow-soft">
              <img src={image} alt={`Gallery image ${index + 1}`} className="h-56 w-full rounded-[18px] object-cover" />
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

export default Gallery;
