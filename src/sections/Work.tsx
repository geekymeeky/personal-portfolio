import { alsoBuilt, projects } from '../data';
import { SectionTitle } from './SectionTitle';

export function Work() {
  return (
    <section id="work" className="wrap py-20 md:py-24">
      <SectionTitle
        title="Selected work"
        intro="Projects I’ve delivered at CloudKaptan, mostly on Q2 Lending implementations for US and Australian lenders."
      />

      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {projects.map((p) => (
          <article key={p.title} className="flex flex-col rounded-2xl border border-line bg-card p-6 sm:p-7">
            <h3 className="text-lg font-semibold tracking-tight">{p.title}</h3>
            <p className="mt-3 leading-relaxed text-muted">
              {p.body[0]}
              {p.highlight && <strong className="font-semibold text-ink">{p.highlight}</strong>}
              {p.body[1]}
            </p>
            <ul className="mt-auto flex flex-wrap gap-1.5 pt-6">
              {p.stack.map((s) => (
                <li key={s} className="rounded-md bg-accent-tint px-2 py-0.5 text-[0.8rem] font-medium text-accent-dark">
                  {s}
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>

      <p className="mt-8 max-w-3xl leading-relaxed text-muted">
        <span className="font-medium text-ink">Also built: </span>
        {alsoBuilt}
      </p>
    </section>
  );
}
