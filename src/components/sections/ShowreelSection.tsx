"use client";

import React from "react";
import { ArrowUpRight } from "lucide-react";
import { WAYPOINTS, Waypoint } from "@/types";

interface ShowreelSectionProps {
  onSelectWaypoint: (waypoint: Waypoint) => void;
}

export function ShowreelSection({ onSelectWaypoint }: ShowreelSectionProps) {
  return (
    <section className="relative w-full border-b border-[#D8D1C7] overflow-hidden bg-[#EAE4DC]">
      <div className="container mx-auto px-6 py-24 md:py-36 relative z-10 flex flex-col items-center text-center">
        <div className="text-[11px] tracking-[0.2em] uppercase text-[#5C5852] mb-5">
          (ARCHITECTURAL STUDY · RESIDENCE 04)
        </div>
        <h2 className="text-[clamp(2.8rem,7vw,6.2rem)] leading-[1.06] font-normal tracking-[-0.02em] text-[#181818] max-w-4xl">
          Every space <span className="italic block text-[#2E2823]">has a voice.</span>
        </h2>
        <p className="mt-6 text-[15px] leading-[1.7] text-[#5C5852] max-w-xl">
          Seven distinct architectural thresholds connected in real time—step directly back into any
          room or outdoor sanctuary below.
        </p>

        <div className="w-full max-w-5xl mt-12 border border-[#D8D1C7] bg-[#F3EFEA]/95 divide-y divide-[#D8D1C7] text-left">
          {WAYPOINTS.map((wp) => (
            <div
              key={wp.id}
              onClick={() => onSelectWaypoint(wp)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  onSelectWaypoint(wp);
                }
              }}
              className="group py-4 px-5 flex flex-wrap items-center justify-between gap-4 cursor-pointer hover:bg-[#EAE4DC]/70 transition-colors"
            >
              <div className="flex items-baseline gap-4">
                <span className="text-[11px] text-[#5C5852] tabular-nums">({wp.index})</span>
                <h4 className="text-xl font-normal text-[#181818] leading-[1.2]">{wp.title}</h4>
                <span className="hidden md:inline text-[12px] text-[#5C5852]">— {wp.area}</span>
              </div>
              <div className="flex items-center gap-4">
                <span className="text-[11px] text-[#5C5852] tabular-nums hidden sm:inline">
                  {wp.dimensions}
                </span>
                <span className="inline-flex items-center gap-1 text-[10px] tracking-[0.14em] uppercase font-medium text-[#181818]">
                  View in 3D
                  <ArrowUpRight size={13} strokeWidth={1.5} />
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
