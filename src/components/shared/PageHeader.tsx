export function PageHeader({ label, title, description }: { label: string; title: string; description?: string }) {
  return (
    <section className="bg-petrol-950 text-white py-16 px-6 border-b border-petrol-900">
      <div className="max-w-7xl mx-auto space-y-4">
        <span className="inline-flex items-center px-4 py-1.5 border border-white/20 text-xs font-semibold uppercase tracking-wider text-lime-300 w-fit">{label}</span>
        <h1 className="text-4xl md:text-5xl font-bold font-serif text-white">{title}</h1>
        {description && <p className="text-petrol-100 text-sm md:text-base max-w-2xl leading-relaxed">{description}</p>}
      </div>
    </section>
  );
}
