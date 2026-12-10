import { ArrowUpRight, Download, Mail, MapPin } from 'lucide-react';
import portrait from '../assets/srijan-portrait.webp';
import { profile } from '../data';
import { LinkedInIcon } from '../icons';

export function Hero() {
  return (
    <section id="top" className="wrap grid items-center gap-12 pt-28 pb-16 md:pt-36 lg:grid-cols-[1fr_minmax(0,26rem)] lg:gap-20 lg:pb-24">
      <div>
        <p className="font-medium text-accent">
          {profile.title}, {profile.company}
        </p>
        <h1 className="mt-4 text-[2.75rem] font-semibold leading-[1.02] tracking-[-0.035em] sm:text-6xl lg:text-7xl">
          {profile.name}
        </h1>
        <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted sm:text-xl">
          I build lending software on Salesforce for lenders in the US and Australia: borrower portals on
          Experience Cloud, loan pricing, and the integrations that carry contracts, credit reports and leads in
          and out of Q2 Lending.
        </p>

        <div className="mt-8 flex flex-wrap gap-3">
          <a href={`mailto:${profile.email}`} className="btn bg-accent text-white hover:bg-accent-dark">
            <Mail className="size-4" aria-hidden />
            Email me
          </a>
          <a href={profile.resume} download className="btn border border-line bg-card hover:border-ink/30">
            <Download className="size-4" aria-hidden />
            Download résumé
          </a>
        </div>

        <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-[0.95rem] text-muted">
          <li className="inline-flex items-center gap-1.5">
            <MapPin className="size-4" aria-hidden />
            {profile.location}
          </li>
          <li>
            <a href={profile.linkedin} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 hover:text-ink">
              <LinkedInIcon className="size-3.5" />
              LinkedIn
            </a>
          </li>
          <li>
            <a href={profile.trailblazer} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 hover:text-ink">
              Trailblazer profile
              <ArrowUpRight className="size-3.5" aria-hidden />
            </a>
          </li>
        </ul>
      </div>

      <div className="overflow-hidden rounded-3xl bg-photo">
        <img
          src={portrait}
          alt={profile.name}
          width={960}
          height={1200}
          fetchPriority="high"
          className="aspect-[5/4] w-full object-cover object-[50%_22%] lg:aspect-[4/5]"
        />
      </div>
    </section>
  );
}
