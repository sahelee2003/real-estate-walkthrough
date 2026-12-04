"use client";

import React from "react";

interface ProcessSectionProps {
  onOpenSpecs: () => void;
}

const PROCESS_STEPS = [
  {
    num: "01",
    title: "Discovery & Site Study",
    body: "Explore solar orientation, slope topography above Lake Lugano, and how daily life moves across interior and courtyard zones.",
  },
  {
    num: "02",
    title: "Concept & Spatial Strategy",
    body: "Establish the 1.2m modular concrete structural grid, double-height living void, and clean sectional separation between public and private wings.",
  },
  {
    num: "03",
    title: "Development & Documentation",
    body: "Calibrate board-formed concrete panel joints, limestone plaster formulas, fluted walnut joinery schedules, and passive SIA 380-1 glazing.",
  },
  {
    num: "04",
    title: "Fabrication & Craftsmanship",
    body: "Precision cast slabs, Swiss rift-cut oak stair treads, matte-black steel stringers, and honed quartzite kitchen monolith assembly.",
  },
  {
    num: "05",
    title: "Landscaping & The Reveal",
    body: "Complete courtyard reflecting pool commissioning, olive specimen planting, soft linen staging, and private handover walkthrough.",
  },
];

export function ProcessSection({ onOpenSpecs }: ProcessSectionProps) {
  return (
    <section className="container mx-auto px-6 py-24 md:py-32 border-b border-[#D8D1C7]">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        <div className="lg:col-span-4">
          <div className="text-[11px] tracking-[0.18em] uppercase text-[#5C5852] mb-3">
            (PROCESS)
          </div>
          <h2 className="text-3xl md:text-5xl font-normal leading-[1.12] text-[#181818] mb-5">
            How do we <span className="italic">work</span>
          </h2>
          <p className="text-[14px] leading-[1.7] text-[#5C5852] mb-7">
            From initial site study and spatial grid calibration to bespoke millwork installation
            and final handover.
          </p>
          <button
            onClick={onOpenSpecs}
            className="cursor-pointer px-5 py-2.5 border border-[#181818] bg-[#F3EFEA] hover:bg-[#181818] text-[#181818] hover:text-[#F3EFEA] text-[11px] tracking-[0.14em] uppercase font-medium transition-colors"
          >
            View SIA Specs →
          </button>
        </div>

        <div className="lg:col-span-8 divide-y divide-[#D8D1C7] border-t border-b border-[#D8D1C7]">
          {PROCESS_STEPS.map((step) => (
            <div
              key={step.num}
              className="py-7 grid grid-cols-1 sm:grid-cols-12 gap-4 items-baseline"
            >
              <div className="sm:col-span-2 text-[11px] tracking-[0.16em] uppercase text-[#5C5852] tabular-nums">
                ({step.num}) PROCESS
              </div>
              <div className="sm:col-span-4">
                <h3 className="text-2xl font-normal leading-[1.18] text-[#181818]">{step.title}</h3>
              </div>
              <div className="sm:col-span-6">
                <p className="text-[14px] leading-[1.7] text-[#5C5852]">{step.body}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
