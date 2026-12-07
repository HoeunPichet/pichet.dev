import { profile } from "@/content/profile";
import { Chapter, ActLabel } from "@/components/layout/chapter";

/** Each word is its own span so the paragraph can light up as you read. */
function LitText({ text }: { text: string }) {
  return (
    <>
      {text.split(" ").map((w, i) => (
        <span key={i} data-word>
          {w}{" "}
        </span>
      ))}
    </>
  );
}

export function About() {
  const [lead, second] = profile.about;
  return (
    <Chapter id="about" className="motion-full:lg:h-[240vh]">
      <div className="section-pad flex min-h-svh flex-col justify-center gap-12 py-28 motion-full:lg:sticky motion-full:lg:top-0 motion-full:lg:h-svh motion-full:lg:py-0">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-3">
            <ActLabel id="about" />
            <h2 id="about-title" className="mt-6 font-display text-step-3">
              Behind
              <br />
              the code
            </h2>
          </div>
          <p className="font-display text-step-3 leading-[1.08] tracking-[-0.03em] lg:col-span-9">
            <LitText text={lead ?? ""} />
          </p>
        </div>
        <div className="grid gap-10 lg:grid-cols-12">
          <p className="max-w-[56ch] text-muted lg:col-span-5 lg:col-start-4" data-depth="0.6">
            {second}
          </p>
          <div className="lg:col-span-3 lg:col-start-10" data-depth="1.2">
            <p className="meta mb-3">What I value</p>
            <ul className="space-y-1.5 text-sm">
              {profile.values.map((v) => (
                <li key={v} className="border-t border-line pt-1.5">
                  {v}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </Chapter>
  );
}
