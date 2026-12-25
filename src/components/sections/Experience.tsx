"use client";

import { SectionHeading } from "@/components/ui/SectionHeading";
import { ExperienceTimeline } from "@/components/ui/ExperienceTimeline";
import { experience } from "@/data/experience";

export function Experience() {
  return (
    <section
      id="experience"
      className="section-padding"
      aria-label="Experience"
    >
      <div className="container-narrow">
        <SectionHeading
          eyebrow="Experience"
          title="Where I&rsquo;ve been building quality."
          description="10+ years across Valtech, Logic Information Systems, Qapitol QA, Test Yantra, and Teleperformance — anchored in Oracle Retail Xstore QA leadership."
        />
        <ExperienceTimeline items={experience} />
      </div>
    </section>
  );
}
