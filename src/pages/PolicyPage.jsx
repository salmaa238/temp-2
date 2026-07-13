import PageHeader from '../components/PageHeader.jsx';
import { Link } from 'react-router-dom';
import { useT } from '../i18n/LanguageContext.jsx';

export default function PolicyPage({ title, subtitle, updated, sections, related = [] }) {
  const { t } = useT();
  return (
    <>
      <PageHeader eyebrow={t('policy.legal')} title={title} subtitle={subtitle}>
        <div className="text-[10px] uppercase tracking-widest2 text-cream-500">{t('policy.lastUpdated')} {updated}</div>
      </PageHeader>
      <section className="mx-auto max-w-5xl px-4 py-14 md:px-8">
        <div className="grid gap-10 md:grid-cols-[220px_1fr]">
          <aside className="hidden md:block">
            <div className="sticky top-24">
              <div className="mb-4 text-[10px] uppercase tracking-widest2 text-gold-400">{t('policy.onThisPage')}</div>
              <ul className="space-y-2 text-sm">
                {sections.map((s) => (
                  <li key={s.id}><a href={`#${s.id}`} className="text-cream-100/70 hover:text-gold-300">{s.heading}</a></li>
                ))}
              </ul>
            </div>
          </aside>
          <div className="border border-coal-700 bg-coal-900/60 p-8 md:p-10">
            <div className="space-y-10">
              {sections.map((s) => (
                <section key={s.id} id={s.id} className="scroll-mt-24">
                  <h2 className="font-display text-2xl text-cream-100">{s.heading}</h2>
                  <div className="mt-3 h-px w-10 bg-gold-400" />
                  <div className="mt-5 space-y-4 text-sm leading-relaxed text-cream-100/80">
                    {s.body.map((p, i) =>
                      typeof p === 'string'
                        ? <p key={i}>{p}</p>
                        : <ul key={i} className="list-disc space-y-1.5 ps-5">{p.list.map((li) => <li key={li}>{li}</li>)}</ul>
                    )}
                  </div>
                </section>
              ))}
            </div>
            {related.length > 0 && (
              <div className="mt-12 border-t border-coal-700 pt-6">
                <div className="mb-3 text-[10px] uppercase tracking-widest2 text-gold-400">{t('policy.related')}</div>
                <div className="flex flex-wrap gap-2">
                  {related.map((r) => (
                    <Link key={r.to} to={r.to} className="border border-coal-700 px-3 py-1.5 text-xs text-cream-100/80 hover:border-gold-400 hover:text-gold-300">{r.label}</Link>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
