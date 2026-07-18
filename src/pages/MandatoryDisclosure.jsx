import SectionHeader from '../components/SectionHeader';

function MandatoryDisclosure() {
  return (
    <div>
      <section className="bg-gradient-to-r from-slate-800 to-slate-700 px-4 py-20 text-white sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-slate-300">Mandatory Disclosure</p>
          <h1 className="mt-4 max-w-3xl text-4xl font-black sm:text-5xl">Essential regulatory and institutional information.</h1>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <SectionHeader eyebrow="Compliance" title="Institutional disclosures at a glance" subtitle="The school maintains transparent records and policy information for parents and stakeholders." />
        <div className="rounded-[28px] border border-slate-200 bg-white p-8 shadow-soft">
          <p className="text-lg leading-8 text-slate-600">This section includes governance, academic oversight, infrastructure details, and statutory disclosures in line with school policy and local education requirements.</p>
        </div>
      </section>
    </div>
  );
}

export default MandatoryDisclosure;
