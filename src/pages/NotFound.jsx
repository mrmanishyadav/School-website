import { Link } from 'react-router-dom';

function NotFound() {
  return (
    <div className="flex min-h-[70vh] items-center justify-center px-4 py-20 sm:px-6 lg:px-8">
      <div className="max-w-2xl rounded-[32px] border border-slate-200 bg-white p-10 text-center shadow-soft">
        <p className="text-sm font-semibold uppercase tracking-[0.3em] text-primary">404</p>
        <h1 className="mt-4 text-4xl font-black text-slate-900 sm:text-5xl">The page you are looking for is unavailable.</h1>
        <p className="mt-5 text-lg leading-8 text-slate-600">The link may be broken or the page may have moved. Please return to the homepage and continue exploring.</p>
        <Link to="/" className="mt-8 inline-flex rounded-full bg-gradient-to-r from-primary to-sky px-6 py-3 font-semibold text-white">Back to Home</Link>
      </div>
    </div>
  );
}

export default NotFound;
