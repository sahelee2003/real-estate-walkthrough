"use client";

import React from "react";
import { Waypoint } from "@/types";
import { AboutSection } from "@/components/sections/AboutSection";
import { ProjectsSection } from "@/components/sections/ProjectsSection";
import { ServicesSection } from "@/components/sections/ServicesSection";
import { ShowreelSection } from "@/components/sections/ShowreelSection";
import { ProcessSection } from "@/components/sections/ProcessSection";
import { TestimonialSection } from "@/components/sections/TestimonialSection";
import { InsightsSection } from "@/components/sections/InsightsSection";
import { FaqSection } from "@/components/sections/FaqSection";
import { InquirySection } from "@/components/sections/InquirySection";
import { SiteFooter } from "@/components/sections/SiteFooter";

interface WebsiteSectionsProps {
  onSelectWaypoint: (waypoint: Waypoint) => void;
  onOpenArchitecture: () => void;
  onOpenInteriors: () => void;
  onOpenSpecs: () => void;
}

export function WebsiteSections({
  onSelectWaypoint,
  onOpenArchitecture,
  onOpenInteriors,
  onOpenSpecs,
}: WebsiteSectionsProps) {
  return (
    <div className="relative z-30 bg-[#F3EFEA] text-[#181818] border-t border-[#D8D1C7]">
      <AboutSection
        onSelectWaypoint={onSelectWaypoint}
        onOpenArchitecture={onOpenArchitecture}
      />
      <ServicesSection onOpenInteriors={onOpenInteriors} />
      <ProjectsSection onSelectWaypoint={onSelectWaypoint} />
      <ShowreelSection onSelectWaypoint={onSelectWaypoint} />
      <ProcessSection onOpenSpecs={onOpenSpecs} />
      <TestimonialSection />
      <InsightsSection
        onOpenArchitecture={onOpenArchitecture}
        onOpenInteriors={onOpenInteriors}
        onOpenSpecs={onOpenSpecs}
      />
      <FaqSection />
      <InquirySection />
      <SiteFooter
        onSelectWaypoint={onSelectWaypoint}
        onOpenArchitecture={onOpenArchitecture}
        onOpenInteriors={onOpenInteriors}
        onOpenSpecs={onOpenSpecs}
      />
    </div>
  );
}
