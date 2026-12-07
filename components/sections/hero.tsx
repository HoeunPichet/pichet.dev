import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import { profile } from "@/content/profile";
import { githubUrl } from "@/content/socials";
import { Chapter, ActLabel } from "@/components/layout/chapter";
import { ExternalLink } from "@/components/ui/external-link";

export function Hero() {
  return (
    <Chapter
      id="top"
      labelledBy="top-title"
      className="flex min-h-svh flex-col justify-between pt-[calc(var(--nav-h)+2rem)] pb-8"
    >
      <div className="section-pad flex items-start justify-between gap-6" data-hero-fade>
        <ActLabel id="top" />
        <p className="meta hidden text-right sm:block">
          {profile.location}
          <br />
          <span className="text-faint">11.56° N · 104.92° E</span>
        </p>
      </div>

      <div className="section-pad relative">
        <h1
          id="top-title"
          className="font-display text-step-6 leading-[0.86] font-medium tracking-[-0.055em] uppercase"
        >
          <span className="block" data-hero-line="1">
            <span className="mask-line">
              <span>Hoeun</span>
            </span>
          </span>
          <span className="block pl-[12vw] sm:pl-[22vw]" data-hero-line="2">
            <span className="mask-line">
              <span>Pichet</span>
            </span>
          </span>
        </h1>
        <div className="mt-6 grid gap-6 sm:mt-10 lg:grid-cols-12" data-hero-fade>
          <p className="meta text-fg lg:col-span-3">
            <span
              className="bg-accent mr-3 inline-block size-1.5 translate-y-[-2px] rounded-full"
              aria-hidden
            />
            {profile.role}
          </p>
          <p className="font-display text-step-2 leading-tight tracking-tight lg:col-span-7 lg:col-start-5">
            {profile.heroLine}
          </p>
        </div>
      </div>

      <div className="section-pad grid items-end gap-8 lg:grid-cols-12">
        <div className="lg:col-span-5" data-hero-fade>
          <p className="text-muted max-w-[46ch]">{profile.intro}</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a href="#work" className="btn btn-primary">
              Explore my work <ArrowDownRight className="size-4" aria-hidden />
            </a>
            <a href="#contact" className="btn">
              Contact
            </a>
            <ExternalLink href={githubUrl} className="btn">
              GitHub <ArrowUpRight className="size-4" aria-hidden />
            </ExternalLink>
          </div>
        </div>
        <a
          href="#about"
          className="meta group hidden items-center gap-4 justify-self-end lg:col-span-3 lg:col-start-10 lg:flex"
          data-hero-fade
        >
          <span>Scroll to begin</span>
          <span className="bg-line relative block h-12 w-px overflow-hidden" aria-hidden>
            <span className="bg-fg absolute inset-x-0 top-0 h-1/2 animate-[scroll-cue_2.4s_var(--ease-cinematic)_infinite]" />
          </span>
        </a>
      </div>
    </Chapter>
  );
}
