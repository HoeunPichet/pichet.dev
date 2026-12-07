import { publishedSkillDomains } from "@/content/skills";
import { Chapter, ActLabel, MaskLines } from "@/components/layout/chapter";
import { SkillsExplorer } from "./skills-explorer";

export function Skills() {
  return (
    <Chapter id="skills" className="section-pad py-32">
      <div className="grid gap-8 lg:grid-cols-12" data-skill-head>
        <div className="lg:col-span-8">
          <ActLabel id="skills" />
          <h2 id="skills-title" className="mt-6 font-display text-step-5">
            <MaskLines lines={["The technology", "ecosystem"]} />
          </h2>
        </div>
        <p className="text-muted lg:col-span-4 lg:self-end">
          Grouped by engineering domain, not by logo. <strong className="font-medium text-fg">Applied</strong> means used in
          professional work or finished projects; <strong className="font-medium text-fg">Learning</strong> means hands-on
          experiments. No percentages — they can&apos;t be measured honestly.
        </p>
      </div>
      <div className="mt-20">
        <SkillsExplorer domains={publishedSkillDomains} />
      </div>
    </Chapter>
  );
}
