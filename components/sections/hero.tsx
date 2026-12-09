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
        {/* Text keeps the left column; the 3D core sits in the open space to the right. */}
        <div className="lg:max-w-[min(100%,46rem)]">
          <p className="speech mb-5 sm:mb-8" data-hero-fade>
            Hi, I&apos;m {profile.displayName}.
          </p>
          <h1
            id="top-title"
            className="font-display text-[clamp(3.2rem,1.2rem+7vw,8rem)] leading-[0.9] font-semibold tracking-[-0.02em] uppercase"
          >
            <span className="block" data-hero-line="1">
              <span className="mask-line">
                <span>Hoeun</span>
              </span>
            </span>
            <span className="block pl-[0.4em]" data-hero-line="2">
              <span className="mask-line">
                <span className="outline-word">Pichet</span>
              </span>
            </span>
          </h1>
          <div className="mt-6 flex flex-col items-start gap-4 sm:mt-8" data-hero-fade>
            <p>
              <span className="chip">{profile.role}</span>
            </p>
            <p className="font-display text-step-2 leading-tight font-medium">
              Engineering{" "}
              <span className="swash" style={{ ["--swash" as string]: "var(--c-sky)" }}>
                systems
              </span>
              . Creating <span className="swash">experiences</span>.
            </p>
          </div>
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
          <span
            className="border-ink relative flex h-12 w-7 justify-center rounded-full border-2 bg-[var(--surface)] pt-2"
            aria-hidden
          >
            <span className="bg-sun block size-2 animate-[scroll-cue_2.2s_var(--ease-cinematic)_infinite] rounded-full" />
          </span>
        </a>
      </div>
    </Chapter>
  );
}
