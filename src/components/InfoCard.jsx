function InfoCard({ title, description, icon, accent }) {
  return (
    <div className="rounded-[28px] border border-slate-200 bg-white p-7 shadow-soft transition duration-300 hover:-translate-y-1 hover:shadow-2xl">
      <div className={`mb-4 flex h-12 w-12 items-center justify-center rounded-2xl ${accent}`}>{icon}</div>
      <h3 className="mb-2 text-xl font-semibold text-slate-900">{title}</h3>
      <p className="leading-7 text-slate-600">{description}</p>
    </div>
  );
}

export default InfoCard;
