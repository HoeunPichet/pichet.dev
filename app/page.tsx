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
import { OpeningSequence } from "@/components/cinematic/opening-sequence";
import { ChapterRail } from "@/components/navigation/chapter-rail";
import { jsonLdString, personJsonLd } from "@/lib/seo/structured-data";

export default function Home() {
  return (
    <>
      {/* eslint-disable-next-line react/no-danger */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdString(personJsonLd()) }} />
      <OpeningSequence />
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
