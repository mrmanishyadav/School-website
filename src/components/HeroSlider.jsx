import { Link } from 'react-router-dom';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, EffectFade, Keyboard, Navigation, Pagination } from 'swiper/modules';
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import 'swiper/css';
import 'swiper/css/effect-fade';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

const slides = [
  {
    title: 'Welcome to Our School',
    description: 'Building future leaders through quality education, values, and joyful discovery.',
    image: '/images/banner 1.jpeg',
    primary: '/admission',
    secondary: '#campus-section',
  },
  {
    title: 'Modern Smart Classrooms',
    description: 'Learning with technology, innovation, and caring mentors in every classroom.',
    image: '/images/banner 3.webp',
    primary: '/admission',
    secondary: '#campus-section',
  },
  {
    title: 'Sports & Activities',
    description: 'Helping every child grow beyond academics through confidence and creativity.',
    image: '/images/about1.jpeg',
    primary: '/admission',
    secondary: '#campus-section',
  },
];

function HeroSlider() {
  const scrollToCampus = () => {
    document.getElementById('campus-section')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section className="relative isolate overflow-hidden">
      <Swiper
        modules={[Autoplay, EffectFade, Keyboard, Navigation, Pagination]}
        effect="fade"
        autoplay={{ delay: 5000, disableOnInteraction: false }}
        keyboard={{ enabled: true }}
        loop
        navigation={{ nextEl: '.hero-next', prevEl: '.hero-prev' }}
        pagination={{ clickable: true }}
        className="h-[84vh] min-h-[640px]"
      >
        {slides.map((slide) => (
          <SwiperSlide key={slide.title}>
            <div className="relative h-full w-full">
              <img src={slide.image} alt={slide.title} className="h-full w-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-r from-slate-950/80 via-slate-900/50 to-slate-900/20" />
              <div className="absolute inset-0 flex items-center">
                <div className="mx-auto flex w-full max-w-7xl flex-col gap-8 px-4 py-10 text-white sm:px-6 lg:px-8">
                  <div className="max-w-3xl">
                    <p className="mb-4 inline-flex rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm font-medium backdrop-blur">Admission Open for 2026–27</p>
                    <h1 className="text-4xl font-black leading-tight sm:text-5xl lg:text-7xl">{slide.title}</h1>
                    <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-200 sm:text-xl">{slide.description}</p>
                  </div>
                  <div className="flex flex-wrap gap-4">
                    <Link to={slide.primary} className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 font-semibold text-primary shadow-lg transition hover:-translate-y-0.5">
                      Apply for Admission <ArrowRight size={18} />
                    </Link>
                    <button onClick={scrollToCampus} className="rounded-full border border-white/50 bg-white/10 px-6 py-3 font-semibold backdrop-blur transition hover:bg-white/20">
                      Explore Campus
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>

      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 flex items-center px-4 sm:px-6 lg:px-8">
        <button className="hero-prev pointer-events-auto rounded-full border border-white/30 bg-white/15 p-3 text-white backdrop-blur transition hover:bg-white/20">
          <ChevronLeft size={22} />
        </button>
      </div>
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 flex items-center px-4 sm:px-6 lg:px-8">
        <button className="hero-next pointer-events-auto rounded-full border border-white/30 bg-white/15 p-3 text-white backdrop-blur transition hover:bg-white/20">
          <ChevronRight size={22} />
        </button>
      </div>
    </section>
  );
}

export default HeroSlider;
