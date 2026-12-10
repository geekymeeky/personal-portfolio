import { ArrowUpRight } from 'lucide-react';
import { certifications, education, profile, skills, trailhead } from '../data';
import { SectionTitle } from './SectionTitle';

export function Credentials() {
  return (
    <section id="credentials" className="wrap py-20 md:py-24">
      <SectionTitle title="Certifications and skills" />

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {certifications.map((c) => (
          <div key={c.name} className="rounded-2xl border border-line bg-card p-6">
            <p className="text-sm text-muted">Salesforce Certified</p>
            <p className="mt-1 text-lg font-semibold leading-snug tracking-tight">{c.name}</p>
            <p className="mt-4 text-sm text-muted">{c.date}</p>
          </div>
        ))}
        <a
          href={profile.trailblazer}
          target="_blank"
          rel="noreferrer"
          className="group rounded-2xl bg-accent p-6 text-white transition-colors hover:bg-accent-dark"
        >
          <p className="flex items-center justify-between text-sm text-white/75">
            Trailhead
            <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden />
          </p>
          <p className="mt-1 text-lg font-semibold leading-snug tracking-tight">{trailhead.rank}</p>
          <p className="mt-4 text-sm text-white/75">
            {trailhead.badges} badges · {trailhead.superbadges} superbadges
          </p>
        </a>
      </div>

      <div className="mt-14 grid gap-10 lg:grid-cols-[1fr_20rem] lg:gap-16">
        <dl className="divide-y divide-line border-y border-line">
          {skills.map((s) => (
            <div key={s.group} className="grid gap-2 py-5 sm:grid-cols-[9rem_1fr] sm:gap-6">
              <dt className="font-medium">{s.group}</dt>
              <dd className="flex flex-wrap gap-1.5">
                {s.items.map((i) => (
                  <span key={i} className="rounded-md border border-line bg-card px-2.5 py-1 text-sm">
                    {i}
                  </span>
                ))}
              </dd>
            </div>
          ))}
        </dl>

        <div className="self-start rounded-2xl border border-line bg-card p-6">
          <p className="text-sm text-muted">Education · {education.period}</p>
          <p className="mt-1 text-lg font-semibold leading-snug tracking-tight">{education.degree}</p>
          <p className="mt-1 text-muted">{education.school}</p>
          <p className="mt-4 text-sm font-medium">{education.grade}</p>
        </div>
      </div>
    </section>
  );
}
