import React from "react";
import Hero from "./Hero";
import ExperienceSection from "./ExperienceSection";
import WorkIndex from "./WorkIndex";
import WritingSection from "./WritingSection";
import Section from "./Section";

const Page = (): JSX.Element => {
  return (
    <main className="mx-auto max-w-5xl px-5 md:px-8">
      <Hero />
      <ExperienceSection />
      <Section id="work" index="02" label="Selected work">
        <WorkIndex />
      </Section>
      <WritingSection />
    </main>
  );
};

export default Page;
