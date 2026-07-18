import SectionHeader from '../components/SectionHeader';

function PrivacyPolicy() {
  return (
    <div>
      <section className="bg-gradient-to-r from-emerald-700 to-teal-600 px-4 py-20 text-white sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-emerald-100">Privacy Policy</p>
          <h1 className="mt-4 max-w-3xl text-4xl font-black sm:text-5xl">How we handle data, consent, and communication responsibly.</h1>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <SectionHeader eyebrow="Data Protection" title="Respecting privacy and maintaining trust" subtitle="We protect student, parent, and visitor information with clear practices and safe systems." />
        <div className="rounded-[28px] border border-slate-200 bg-white p-8 shadow-soft">
          <p className="text-lg leading-8 text-slate-600">This policy explains how the school collects, uses, and protects personal information provided through forms, admissions, and communications. Access to data is limited to authorized staff and secure processes.</p>
        </div>
      </section>
    </div>
  );
}

export default PrivacyPolicy;
