import Link from "next/link";
import { Monogram } from "@/components/ui/monogram";

export default function NotFound() {
  return (
    <main id="main" className="section-pad relative z-10 flex min-h-svh flex-col justify-center">
      <p className="act-label">Scene missing · 404</p>
      <h1 className="mt-8 font-display text-step-6 leading-[0.86]">Cut.</h1>
      <p className="mt-8 max-w-[44ch] text-step-1 text-muted">
        This scene isn&apos;t in the film. The page may have moved, or the link may be mistyped.
      </p>
      <div className="mt-10 flex flex-wrap gap-3">
        <Link href="/" className="btn btn-primary">
          Back to the beginning
        </Link>
        <Link href="/#work" className="btn">
          Selected work
        </Link>
      </div>
      <Monogram className="absolute right-[var(--gutter)] bottom-10 size-16 text-faint" />
    </main>
  );
}
