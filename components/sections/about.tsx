import { profile } from "@/content/profile";
import { Chapter, ActLabel } from "@/components/layout/chapter";
import { Portrait } from "@/components/ui/portrait";
import { LazyScene } from "@/components/three/lazy-scene";
import { AvatarScene } from "@/components/three/avatar-scene";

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

const valueColours = [
  "var(--c-sun)",
  "var(--c-sky)",
  "var(--c-coral)",
  "var(--c-mint)",
  "var(--c-lilac)",
];

export function About() {
  const [lead, second] = profile.about;
  return (
    <Chapter id="about" className="motion-full:lg:h-[240vh]">
      <div className="section-pad motion-full:lg:sticky motion-full:lg:top-0 motion-full:lg:h-svh motion-full:lg:py-0 flex min-h-svh flex-col justify-center gap-12 py-28">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-3">
            <ActLabel id="about" />
            <h2 id="about-title" className="font-display text-step-3 mt-6">
              Behind
              <br />
              the{" "}
              <span className="swash" style={{ ["--swash" as string]: "var(--c-mint)" }}>
                code
              </span>
            </h2>
          </div>
          <p className="font-display text-step-3 leading-[1.1] font-medium tracking-[-0.01em] lg:col-span-9">
            <LitText text={lead ?? ""} />
          </p>
        </div>
        <div className="grid items-center gap-10 lg:grid-cols-12">
          <div className="w-44 sm:w-52 lg:col-span-3 lg:w-full lg:max-w-60" data-depth="0.9">
            <LazyScene
              className="toy-stage"
              camera={{ position: [0, 0.15, 9], fov: 30 }}
              fallback={<Portrait className="-rotate-2" />}
            >
              <AvatarScene />
            </LazyScene>
          </div>
          <p className="text-muted max-w-[56ch] lg:col-span-5" data-depth="0.6">
            {second}
          </p>
          <div className="lg:col-span-4" data-depth="1.2">
            <p className="meta mb-4">What I value</p>
            <ul className="flex flex-wrap gap-2.5">
              {profile.values.map((v, i) => (
                <li
                  key={v}
                  className="chip text-sm"
                  data-value
                  style={{ ["--chip" as string]: valueColours[i % valueColours.length] }}
                >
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
