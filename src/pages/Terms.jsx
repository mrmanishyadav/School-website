import SectionHeader from '../components/SectionHeader';

function Terms() {
  return (
    <div>
      <section className="bg-gradient-to-r from-amber-600 to-orange-500 px-4 py-20 text-white sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-amber-100">Terms</p>
          <h1 className="mt-4 max-w-3xl text-4xl font-black sm:text-5xl">Terms and conditions for using our school website and services.</h1>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <SectionHeader eyebrow="Website Use" title="Clear terms for digital interaction" subtitle="These terms explain acceptable use of the website, communications, and online resources." />
        <div className="rounded-[28px] border border-slate-200 bg-white p-8 shadow-soft">
          <p className="text-lg leading-8 text-slate-600">Visitors are expected to use the website responsibly and respectfully. The school reserves the right to monitor content and withdraw access where policies are violated.</p>
        </div>
      </section>
    </div>
  );
}

export default Terms;
