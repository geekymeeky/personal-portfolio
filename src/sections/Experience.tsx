import { cloudkaptan, earlier } from '../data';
import { SectionTitle } from './SectionTitle';

export function Experience() {
  return (
    <section id="experience" className="border-y border-line bg-card py-20 md:py-24">
      <div className="wrap">
        <SectionTitle title="Experience" intro="Three and a half years at CloudKaptan, after a run of internships and freelance work during college." />

        <div className="grid gap-10 lg:grid-cols-[18rem_1fr] lg:gap-16">
          <div>
            <h3 className="text-xl font-semibold tracking-tight">{cloudkaptan.company}</h3>
            <p className="mt-1 text-muted">{cloudkaptan.context}</p>
            <p className="mt-1 text-sm text-muted">{cloudkaptan.location}</p>

            <ol className="mt-6 space-y-4 border-l border-line pl-5">
              {cloudkaptan.roles.map((r, i) => (
                <li key={r.title} className="relative">
                  <span
                    aria-hidden
                    className={`absolute top-[0.45rem] -left-[1.6rem] size-2.5 rounded-full ring-4 ring-card ${
                      i === 0 ? 'bg-accent' : 'bg-line'
                    }`}
                  />
                  <p className="font-medium">{r.title}</p>
                  <p className="text-sm text-muted">{r.period}</p>
                </li>
              ))}
            </ol>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-muted">What the job involves</h4>
            <ul className="mt-4 grid gap-x-10 gap-y-3 sm:grid-cols-2">
              {cloudkaptan.duties.map((d) => (
                <li key={d} className="flex gap-3 leading-relaxed">
                  <span aria-hidden className="mt-[0.65rem] h-px w-3 shrink-0 bg-accent" />
                  {d}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-16 border-t border-line pt-10">
          <h3 className="text-xl font-semibold tracking-tight">Before CloudKaptan</h3>
          <ul className="mt-6 divide-y divide-line">
            {earlier.map((e) => (
              <li key={e.company} className="grid gap-1 py-5 sm:grid-cols-[18rem_1fr] sm:gap-16">
                <div>
                  <p className="font-medium">{e.company}</p>
                  <p className="text-sm text-muted">
                    {e.period} · {e.where}
                  </p>
                </div>
                <div>
                  <p className="font-medium">{e.title}</p>
                  {e.detail && <p className="mt-1 leading-relaxed text-muted">{e.detail}</p>}
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
