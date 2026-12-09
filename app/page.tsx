import { Hero } from "@/components/sections/hero";
import { About } from "@/components/sections/about";
import { Journey } from "@/components/sections/journey";
import { Skills } from "@/components/sections/skills";
import { Work } from "@/components/sections/work";
import { Experience } from "@/components/sections/experience";
import { Mindset } from "@/components/sections/mindset";
import { HumanAI } from "@/components/sections/human-ai";
import { Activity } from "@/components/sections/activity";
import { NextChapter } from "@/components/sections/next-chapter";
import { Contact } from "@/components/sections/contact";
import { CinematicStage } from "@/components/cinematic/cinematic-stage";
import { SkyWorld } from "@/components/cinematic/sky-world";
import { OpeningSequence } from "@/components/cinematic/opening-sequence";
import { ChapterRail } from "@/components/navigation/chapter-rail";
import { personJsonLd } from "@/lib/seo/structured-data";
import { JsonLd } from "@/components/ui/json-ld";

export default function Home() {
  return (
    <>
      <JsonLd data={personJsonLd()} />
      <OpeningSequence />
      <SkyWorld />
      <CinematicStage />
      <ChapterRail />
      <main id="main" className="relative z-10">
        <Hero />
        <About />
        <Journey />
        <Skills />
        <Work />
        <Experience />
        <Mindset />
        <HumanAI />
        <Activity />
        <NextChapter />
        <Contact />
      </main>
    </>
  );
}
