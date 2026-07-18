import { useState, useEffect } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Menu, X, Phone, Mail, Search, ArrowRight } from 'lucide-react';

const navItems = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Academics', to: '/academics' },
  { label: 'Admission', to: '/admission' },
  { label: 'Gallery', to: '/gallery' },
  { label: 'Events', to: '/events' },
  { label: 'News', to: '/news' },
  { label: 'Facilities', to: '/facilities' },
  { label: 'Contact', to: '/contact' },
  { label: 'Transport', to: '/transport' },
];

function Layout({ children }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <div className="min-h-screen bg-base text-ink">
      <header className={`sticky top-0 z-50 transition-all duration-300 ${scrolled ? 'bg-white/90 shadow-soft backdrop-blur-xl' : 'bg-transparent'}`}>
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
          <Link to="/" className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-primary to-sky text-lg font-bold text-white">BF</div>
            <div>
              <p className="text-sm font-semibold text-primary">Bright Future</p>
              <p className="text-xs text-slate-600">School of Excellence</p>
            </div>
          </Link>

          <nav className="hidden items-center gap-6 lg:flex">
            {navItems.map((item) => (
              <NavLink key={item.to} to={item.to} className={({ isActive }) => `text-sm font-semibold transition ${isActive ? 'text-primary' : 'text-slate-700 hover:text-primary'}`}>
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="hidden items-center gap-3 lg:flex">
            <button className="rounded-full border border-slate-200 bg-white p-2.5 text-slate-600 shadow-sm">
              <Search size={18} />
            </button>
            <Link to="/admission" className="rounded-full bg-gradient-to-r from-primary to-sky px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-sky-200">Apply Now</Link>
          </div>

          <button className="rounded-full border border-slate-200 bg-white p-2.5 text-slate-700 shadow-sm lg:hidden" onClick={() => setMenuOpen(!menuOpen)}>
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

        {menuOpen && (
          <div className="border-t border-slate-200 bg-white/95 px-4 py-5 shadow-lg lg:hidden">
            <div className="flex flex-col gap-3">
              {navItems.map((item) => (
                <NavLink key={item.to} to={item.to} className={({ isActive }) => `rounded-2xl px-3 py-2 text-sm font-semibold ${isActive ? 'bg-primary/10 text-primary' : 'text-slate-700'}`} onClick={() => setMenuOpen(false)}>
                  {item.label}
                </NavLink>
              ))}
            </div>
          </div>
        )}
      </header>

      <main>{children}</main>

      <footer className="border-t border-slate-200 bg-slate-950 px-4 py-12 text-white sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-4">
          <div>
            <h3 className="mb-3 text-lg font-semibold">Bright Future School</h3>
            <p className="text-sm leading-7 text-slate-400">Creating joyful, future-ready learners through a premium and caring educational experience.</p>
          </div>
          <div>
            <h4 className="mb-4 font-semibold">Quick Links</h4>
            <ul className="space-y-2 text-sm text-slate-400">
              <li><Link to="/about" className="hover:text-white">About</Link></li>
              <li><Link to="/academics" className="hover:text-white">Academics</Link></li>
              <li><Link to="/admission" className="hover:text-white">Admissions</Link></li>
              <li><Link to="/contact" className="hover:text-white">Contact</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="mb-4 font-semibold">Contact</h4>
            <ul className="space-y-2 text-sm text-slate-400">
              <li className="flex items-center gap-2"><Phone size={16} /> +91 98765 43210</li>
              <li className="flex items-center gap-2"><Mail size={16} /> admissions@brightfuture.edu</li>
            </ul>
          </div>
          <div>
            <h4 className="mb-4 font-semibold">Newsletter</h4>
            <p className="mb-3 text-sm text-slate-400">Stay updated with school news, events, and admissions.</p>
            <div className="flex rounded-full border border-slate-700 bg-slate-900 p-1">
              <input className="w-full bg-transparent px-3 text-sm outline-none" placeholder="Email address" />
              <button className="rounded-full bg-gradient-to-r from-primary to-sky px-4 py-2 text-sm font-semibold text-white">Join</button>
            </div>
            <div className="mt-4 flex flex-wrap gap-3 text-sm text-slate-400">
              <Link to="/privacy-policy" className="hover:text-white">Privacy</Link>
              <Link to="/terms" className="hover:text-white">Terms</Link>
              <Link to="/mandatory-disclosure" className="hover:text-white">Disclosure</Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default Layout;
