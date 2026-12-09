import Link from "next/link";
import { Monogram } from "@/components/ui/monogram";

export default function NotFound() {
  return (
    <main id="main" className="section-pad relative z-10 flex min-h-svh flex-col justify-center">
      <p className="act-label">Scene missing · 404</p>
      <h1 className="font-display outline-word text-step-6 mt-8 leading-[0.9]">Cut.</h1>
      <p className="text-step-1 text-muted mt-8 max-w-[44ch]">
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
      <Monogram className="text-faint absolute right-[var(--gutter)] bottom-10 size-16" />
    </main>
  );
}
