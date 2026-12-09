import { publishedSkillDomains } from "@/content/skills";
import { Chapter, ActLabel, MaskLines } from "@/components/layout/chapter";
import { SkillsClassroom } from "./skills-classroom";

export function Skills() {
  return (
    <Chapter id="skills" className="section-pad motion-full:pb-0 py-32">
      <div className="grid gap-8 lg:grid-cols-12" data-skill-head>
        <div className="lg:col-span-8">
          <ActLabel id="skills" />
          <h2 id="skills-title" className="font-display text-step-5 mt-6">
            <MaskLines lines={["The technology", "ecosystem"]} />
          </h2>
        </div>
        <p className="text-muted lg:col-span-4 lg:self-end">
          A short lesson for each engineering domain.{" "}
          <strong className="text-fg font-medium">Applied</strong> means used in professional work
          or finished projects; <strong className="text-fg font-medium">Learning</strong> means
          hands-on experiments. No percentages — they can&apos;t be measured honestly.
        </p>
      </div>
      <div className="mt-16">
        <SkillsClassroom domains={publishedSkillDomains} />
      </div>
    </Chapter>
  );
}
