import { ArrowUpRight, Mail } from "lucide-react";
import { EMAIL, socials } from "@/content/socials";
import { profile } from "@/content/profile";
import { Chapter, ActLabel, MaskLines } from "@/components/layout/chapter";
import { ExternalLink } from "@/components/ui/external-link";
import { Monogram } from "@/components/ui/monogram";
import { mailtoHref } from "@/lib/utilities/url";
import { CopyEmail } from "./copy-email";

export function Contact() {
  const mailto = mailtoHref(EMAIL) ?? undefined;
  const links = socials.filter((s) => s.id !== "email" && !s.evidence.review);
  return (
    <Chapter
      id="contact"
      className="section-pad flex min-h-svh flex-col justify-between pt-40 pb-10"
    >
      <div>
        <ActLabel id="contact" />
        <h2
          id="contact-title"
          className="font-display text-step-5 mt-8 leading-[0.92]"
          data-contact-head
        >
          <MaskLines lines={["The next great system", "starts with a", "conversation."]} />
        </h2>
        <div className="mt-14 flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <a
            href={mailto}
            className="group font-display text-step-2 hover:text-accent sm:text-step-3"
            data-testid="email-link"
          >
            <Mail className="mr-4 inline size-[0.7em] -translate-y-[0.06em]" aria-hidden />
            <span className="link-underline">
              {EMAIL.split("@")[0]}
              <wbr />@{EMAIL.split("@")[1]}
            </span>
          </a>
          <div className="flex flex-wrap gap-3">
            <CopyEmail email={EMAIL} />
            {links.map((l) => (
              <ExternalLink key={l.id} href={l.href} className="btn">
                {l.label} <ArrowUpRight className="size-4" aria-hidden />
              </ExternalLink>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-32">
        <p
          data-closing-mark
          aria-hidden
          className="font-display flex items-center justify-center gap-[0.3em] text-[clamp(3rem,13vw,12rem)] leading-none font-medium tracking-[0.32em]"
        >
          <Monogram className="size-[0.72em]" />
          PICHET
        </p>
        <footer className="meta border-line mt-12 flex flex-col gap-3 border-t pt-6 tracking-normal normal-case sm:flex-row sm:justify-between">
          <span>
            © {new Date().getFullYear()} {profile.name}. {profile.location}.
          </span>
          <span>Static site · no trackers · built with Next.js, Three.js and GSAP</span>
          <a href="#top" className="link-underline self-start">
            Back to the beginning ↑
          </a>
        </footer>
      </div>
    </Chapter>
  );
}
