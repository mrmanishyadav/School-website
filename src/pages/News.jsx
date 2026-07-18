import SectionHeader from '../components/SectionHeader';

const featuredStory = {
  title: 'Student leadership team launches community outreach program',
  description: 'Our young leaders are organizing reading and wellness activities for children in nearby neighborhoods.',
  image: '/images/students-knowing-right-answer.jpg',
};

const articles = [
  { title: 'Science lab innovation week inspires curiosity', image: '/images/labs 1.jpeg' },
  { title: 'Annual sports meet celebrates teamwork and resilience', image: '/images/sports.jpg' },
  { title: 'Teachers recognised for excellence in student mentorship', image: '/images/confident-teacher-explaining-lesson-pupils.jpg' },
];

function News() {
  return (
    <div>
      <section className="bg-gradient-to-r from-sky-700 to-cyan-600 px-4 py-20 text-black sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[1fr_0.9fr]">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-sky-100">News</p>
            <h1 className="mt-4 max-w-3xl text-4xl font-black sm:text-5xl">Latest updates, announcements, and achievements from the school community.</h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-sky-100">Stay connected with the stories, milestones, and celebrations shaping life at Bright Future School.</p>
          </div>
          <div className="overflow-hidden rounded-[32px] border border-white/20 bg-white/10 p-3 shadow-2xl backdrop-blur">
            <img src="/images/best-day-my-year.jpg" alt="Students enjoying a school celebration" className="h-[300px] w-full rounded-[24px] object-cover" />
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <SectionHeader eyebrow="Latest Updates" title="Stay connected with the school community" subtitle="Read about student achievements, festivities, and important notices." />
        <div className="mt-8 grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="overflow-hidden rounded-[32px] border border-slate-200 bg-white shadow-soft">
            <img src={featuredStory.image} alt={featuredStory.title} className="h-72 w-full object-cover" />
            <div className="p-8">
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-primary">Featured Story</p>
              <h3 className="mt-3 text-2xl font-semibold text-slate-900">{featuredStory.title}</h3>
              <p className="mt-3 leading-8 text-slate-600">{featuredStory.description}</p>
            </div>
          </div>
          <div className="space-y-4">
            {articles.map((article) => (
              <div key={article.title} className="flex gap-4 rounded-[24px] border border-slate-200 bg-white p-4 shadow-soft">
                <img src={article.image} alt={article.title} className="h-24 w-24 rounded-[16px] object-cover" />
                <div>
                  <h4 className="font-semibold text-slate-900">{article.title}</h4>
                  <p className="mt-2 text-sm leading-7 text-slate-600">Fresh highlights from classrooms, activities, and campus achievements.</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

export default News;
