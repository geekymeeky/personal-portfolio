import { ArrowUpRight, Mail } from 'lucide-react';
import { profile } from '../data';
import { LinkedInIcon } from '../icons';

export function Contact() {
  return (
    <section id="contact" className="wrap pb-16">
      <div className="rounded-3xl bg-ink px-6 py-12 text-white sm:px-12 sm:py-16">
        <h2 className="text-3xl font-semibold tracking-[-0.025em] sm:text-4xl">Get in touch</h2>
        <p className="mt-3 max-w-xl text-lg leading-relaxed text-white/70">
          I’m happy to talk about Salesforce and Q2 Lending work. Email is the quickest way to reach me.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <a href={`mailto:${profile.email}`} className="btn bg-white text-ink hover:bg-white/90">
            <Mail className="size-4" aria-hidden />
            {profile.email}
          </a>
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noreferrer"
            className="btn border border-white/20 hover:border-white/50"
          >
            <LinkedInIcon className="size-3.5" />
            LinkedIn
          </a>
          <a
            href={profile.trailblazer}
            target="_blank"
            rel="noreferrer"
            className="btn border border-white/20 hover:border-white/50"
          >
            Trailblazer
            <ArrowUpRight className="size-4" aria-hidden />
          </a>
        </div>
      </div>
      <p className="mt-8 text-sm text-muted">
        © {new Date().getFullYear()} {profile.name}
      </p>
    </section>
  );
}
