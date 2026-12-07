"use client";

import React from "react";
import { Waypoint } from "@/types";
import { AboutSection } from "@/components/sections/AboutSection";
import { ServicesSection } from "@/components/sections/ServicesSection";
import { TestimonialSection } from "@/components/sections/TestimonialSection";

interface WebsiteSectionsProps {
  onSelectWaypoint: (waypoint: Waypoint) => void;
  onOpenArchitecture: () => void;
  onOpenInteriors: () => void;
  onOpenSpecs?: () => void;
}

export function WebsiteSections({
  onSelectWaypoint,
  onOpenArchitecture,
  onOpenInteriors,
}: WebsiteSectionsProps) {
  return (
    <div className="relative z-30 bg-[#F3EFEA] text-[#181818] border-t border-[#D8D1C7]">
      <AboutSection
        onSelectWaypoint={onSelectWaypoint}
        onOpenArchitecture={onOpenArchitecture}
      />
      <ServicesSection onOpenInteriors={onOpenInteriors} />
      <TestimonialSection />
    </div>
  );
}
