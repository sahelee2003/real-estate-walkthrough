"use client";

import React, { useState } from "react";
import Image from "next/image";
import { ArrowUpRight, MoveHorizontal } from "lucide-react";
import { WAYPOINTS, Waypoint } from "@/types";

interface ProjectsSectionProps {
  onSelectWaypoint: (waypoint: Waypoint) => void;
}

const SELECTED_PROJECTS = [
  {
    waypointId: 0,
    category: "Exterior & Plinth",
    year: "2026",
    title: "The Limestone Terrace",
    subtitle: "Reflecting pool, basalt rockery & sculpted olive trees",
    image: "/images/exterior-courtyard.jpg",
    alt: "Residence 04 exterior terrace with cedar louvers and reflecting pool",
  },
  {
    waypointId: 1,
    category: "Interior Architecture",
    year: "2026",
    title: "The Double-Height Pavilion",
    subtitle: "6.4m concrete salon with Belgian linen seating & stone hearth",
    image: "/images/staged-living.jpg",
    alt: "Staged double-height living room with cream linen sectional",
  },
  {
    waypointId: 2,
    category: "Culinary & Millwork",
    year: "2026",
    title: "Monolith & Oak",
    subtitle: "Honed Taj Mahal quartzite island & smoked oak dining table",
    image: "/images/kitchen-quartz.jpg",
    alt: "Minimalist quartzite kitchen island and oak dining pavilion",
  },
  {
    waypointId: 4,
    category: "Private Retreat",
    year: "2026",
    title: "Fluted Walnut Quarter",
    subtitle: "Vertical walnut acoustic slatting & warm cove illumination",
    image: "/images/master-walnut.jpg",
    alt: "Master bedroom suite with vertical fluted walnut headboard wall",
  },
];

export function ProjectsSection({ onSelectWaypoint }: ProjectsSectionProps) {
  const [sliderPos, setSliderPos] = useState(50);

  return (
    <section
      id="projects"
      className="container mx-auto px-6 py-24 md:py-32 border-b border-[#D8D1C7]"
    >
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 pb-10 border-b border-[#D8D1C7]">
        <div>
          <div className="text-[11px] tracking-[0.18em] uppercase text-[#5C5852] mb-3">
            (PROJECTS &amp; SPACES)
          </div>
          <h2 className="text-3xl md:text-5xl font-normal leading-[1.12] tracking-[-0.015em] text-[#181818]">
            Latest Architectural <span className="italic">Spaces</span>
          </h2>
        </div>
        <button
          onClick={() => onSelectWaypoint(WAYPOINTS[1])}
          className="cursor-pointer self-start sm:self-auto px-4 py-2 border border-[#D8D1C7] hover:border-[#181818] text-[11px] tracking-[0.14em] uppercase font-medium transition-colors"
        >
          Enter Interior Tour ↑
        </button>
      </div>

      {/* 2x2 Featured Spaces Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-12">
        {SELECTED_PROJECTS.map((proj) => {
          const targetWp = WAYPOINTS[proj.waypointId] || WAYPOINTS[0];
          return (
            <div
              key={proj.title}
              onClick={() => onSelectWaypoint(targetWp)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  onSelectWaypoint(targetWp);
                }
              }}
              className="group cursor-pointer border border-[#D8D1C7] bg-[#EAE4DC]/35 hover:border-[#181818] transition-colors flex flex-col"
            >
              <div className="relative w-full aspect-[16/10] overflow-hidden border-b border-[#D8D1C7] bg-[#EAE4DC]">
                <Image
                  src={proj.image}
                  alt={proj.alt}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
              <div className="p-6 md:p-7 flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between text-[11px] tracking-[0.12em] uppercase text-[#5C5852] mb-2">
                    <span>{proj.category}</span>
                    <span className="tabular-nums">{proj.year}</span>
                  </div>
                  <h3 className="text-2xl md:text-3xl font-normal leading-[1.15] text-[#181818]">
                    {proj.title}
                  </h3>
                  <p className="text-[14px] text-[#5C5852] leading-[1.65] mt-2">{proj.subtitle}</p>
                </div>

                <div className="mt-5 pt-4 border-t border-[#D8D1C7] flex items-center justify-between text-[11px] tracking-[0.12em] uppercase font-medium text-[#181818]">
                  <span>See Space in 3D</span>
                  <ArrowUpRight size={14} strokeWidth={1.5} />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Shell-to-Staged Interactive Architectural Comparison */}
      <div className="mt-20 pt-14 border-t border-[#D8D1C7]">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
          <div>
            <div className="text-[11px] tracking-[0.18em] uppercase text-[#5C5852] mb-2">
              (SHELL TO STAGED COMPARISON)
            </div>
            <h3 className="text-2xl md:text-4xl font-normal leading-[1.15]">
              Raw concrete structure vs. <span className="italic">staged warmth</span>
            </h3>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={() => setSliderPos(88)}
              className={`cursor-pointer px-3 py-1.5 border text-[10px] tracking-[0.12em] uppercase transition-colors ${
                sliderPos > 65
                  ? "bg-[#181818] text-[#F3EFEA] border-[#181818]"
                  : "bg-[#F3EFEA] text-[#5C5852] border-[#D8D1C7] hover:border-[#181818]"
              }`}
            >
              Structural Shell
            </button>
            <button
              onClick={() => setSliderPos(12)}
              className={`cursor-pointer px-3 py-1.5 border text-[10px] tracking-[0.12em] uppercase transition-colors ${
                sliderPos < 35
                  ? "bg-[#181818] text-[#F3EFEA] border-[#181818]"
                  : "bg-[#F3EFEA] text-[#5C5852] border-[#D8D1C7] hover:border-[#181818]"
              }`}
            >
              Staged Living
            </button>
          </div>
        </div>

        <div className="relative w-full aspect-[16/10] md:aspect-[21/10] border border-[#D8D1C7] bg-[#EAE4DC] overflow-hidden select-none">
          <Image
            src="/images/staged-living.jpg"
            alt="Staged Living Pavilion interior"
            fill
            sizes="(max-width: 1280px) 100vw, 1280px"
            className="object-cover"
          />
          <div
            className="absolute inset-0 overflow-hidden"
            style={{ clipPath: `inset(0 ${100 - sliderPos}% 0 0)` }}
          >
            <Image
              src="/images/shell-concrete.jpg"
              alt="Unfurnished concrete structural shell interior"
              fill
              sizes="(max-width: 1280px) 100vw, 1280px"
              className="object-cover"
            />
          </div>

          <div className="absolute top-4 left-4 z-10 px-3 py-1.5 bg-[#F3EFEA]/92 border border-[#D8D1C7] text-[10px] tracking-[0.14em] uppercase text-[#181818] pointer-events-none">
            (01) Structural Shell
          </div>
          <div className="absolute top-4 right-4 z-10 px-3 py-1.5 bg-[#F3EFEA]/92 border border-[#D8D1C7] text-[10px] tracking-[0.14em] uppercase text-[#181818] pointer-events-none">
            (02) Staged Residence
          </div>

          <div
            className="absolute top-0 bottom-0 z-10 w-[1px] bg-[#F3EFEA] pointer-events-none"
            style={{ left: `${sliderPos}%` }}
          >
            <div className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 w-9 h-9 bg-[#181818] border border-[#F3EFEA] text-[#F3EFEA] flex items-center justify-center">
              <MoveHorizontal size={15} strokeWidth={1.5} />
            </div>
          </div>

          <input
            type="range"
            min={5}
            max={95}
            value={sliderPos}
            aria-label="Compare unfurnished concrete shell and staged living pavilion"
            onChange={(e) => setSliderPos(Number(e.target.value))}
            className="absolute inset-0 z-20 w-full h-full opacity-0 cursor-ew-resize"
          />
        </div>
      </div>
    </section>
  );
}
