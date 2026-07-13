export default function PageHeader({ eyebrow, title, subtitle, children }) {
  return (
    <section className="relative border-b border-coal-700 bg-coal-950">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gold-400 to-transparent" />
      <div className="mx-auto max-w-7xl px-4 py-14 text-center md:px-8 md:py-20">
        {eyebrow && <div className="eyebrow mb-3">{eyebrow}</div>}
        <h1 className="section-title">{title}</h1>
        {subtitle && <p className="mx-auto mt-4 max-w-2xl text-sm text-cream-100/70 md:text-base">{subtitle}</p>}
        {children && <div className="mt-7 flex flex-wrap justify-center gap-3">{children}</div>}
        <div className="mx-auto mt-7 h-px w-12 bg-gold-400" />
      </div>
    </section>
  );
}
