"use client";

import React, { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { useLenis } from "lenis/react";
import { WAYPOINTS, Waypoint } from "@/types";

interface AboutSectionProps {
  onSelectWaypoint: (waypoint: Waypoint) => void;
  onOpenArchitecture: () => void;
}

const ABOUT_GALLERY_TILES = [
  {
    src: "/images/shell-concrete.jpg",
    alt: "Raw fair-faced concrete structural shell",
    waypointId: 3,
  },
  {
    src: "/images/kitchen-quartz.jpg",
    alt: "Monolithic honed quartzite kitchen island and oak dining",
    waypointId: 2,
  },
  {
    src: "/images/staged-living.jpg",
    alt: "Double-height living pavilion with Belgian linen sofa",
    waypointId: 1,
  },
  {
    src: "/images/master-walnut.jpg",
    alt: "Master suite fluted walnut feature wall",
    waypointId: 4,
  },
  {
    src: "/images/exterior-courtyard.jpg",
    alt: "Nordic Brutalist villa exterior with courtyard pool",
    waypointId: 0,
  },
];

const RESIDENCE_STATS = [
  { value: "480", tag: "(m² built)", label: "Gross built volume." },
  { value: "850", tag: "(m² plot)", label: "Limestone plinth & pool." },
  { value: "6.4", tag: "(m height)", label: "Double-height living." },
  { value: "07", tag: "(spaces)", label: "Guided 3D walkthrough." },
];

export function AboutSection({ onSelectWaypoint, onOpenArchitecture }: AboutSectionProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const currentXRef = useRef(0);
  const targetOffsetRef = useRef(0);
  const directionRef = useRef(-1);
  const isHoveredRef = useRef(false);
  const prevScrollRef = useRef<number | null>(null);

  // Sync marquee motion & direction directly with Lenis vertical mouse scroll
  useLenis((lenis) => {
    const prev = prevScrollRef.current;
    if (prev !== null) {
      const delta = lenis.scroll - prev;
      if (Math.abs(delta) > 0.01) {
        targetOffsetRef.current -= delta * 1.6;
        directionRef.current = delta > 0 ? -1 : 1;
      }
    }
    prevScrollRef.current = lenis.scroll;
  });

  // 60/120fps smooth ticker blending scroll-driven translation + ambient drift
  useEffect(() => {
    const update = (_time: number, deltaTime: number) => {
      const el = trackRef.current;
      if (!el) return;

      const singleTrackWidth = el.scrollWidth / 3;
      if (singleTrackWidth <= 0) return;

      const dt = Math.min(deltaTime / 1000, 0.05);
      if (!isHoveredRef.current) {
        targetOffsetRef.current += directionRef.current * 55 * dt;
      }

      // Smooth interpolation toward scroll + drift target
      currentXRef.current += (targetOffsetRef.current - currentXRef.current) * 0.14;

      const wrapped = gsap.utils.wrap(-singleTrackWidth, 0, currentXRef.current);
      el.style.transform = `translate3d(${wrapped.toFixed(2)}px, 0, 0)`;
    };

    gsap.ticker.add(update);
    return () => {
      gsap.ticker.remove(update);
    };
  }, []);

  return (
    <section
      id="about"
      className="w-full py-24 md:py-32 border-b border-[#D8D1C7] overflow-hidden"
    >
      {/* Indented Editorial Header & Narrative Column */}
      <div className="max-w-5xl mx-auto px-6">
        <div className="flex flex-wrap items-center justify-between gap-6 mb-10 md:mb-12">
          <h2 className="font-serif text-[clamp(3.2rem,6vw,5.2rem)] leading-[1.08] font-normal uppercase tracking-[-0.02em] text-[#181818]">
            ABOUT
          </h2>

          <button
            onClick={onOpenArchitecture}
            className="cursor-pointer px-6 py-3.5 bg-[#9A6847] hover:bg-[#181818] text-[#F3EFEA] rounded-none text-[13px] tracking-[0.04em] font-medium transition-colors"
          >
            More About Us →
          </button>
        </div>

        <p className="text-[19px] md:text-[22px] leading-[1.6] text-[#181818] max-w-[680px]">
          Every home has a rhythm. We listen before we sketch. Atelier Form blends raw materiality
          with quiet luxury—creating concrete, cedar, and walnut residences that age like good wood,
          not fast fashion.
        </p>
      </div>

      {/* Full-Bleed Mouse-Scroll & Smooth Infinite Marquee Architectural Strip */}
      <div
        className="mt-16 md:mt-20 w-full overflow-hidden"
        onMouseEnter={() => {
          isHoveredRef.current = true;
        }}
        onMouseLeave={() => {
          isHoveredRef.current = false;
        }}
      >
        <div ref={trackRef} className="flex w-max will-change-transform">
          {[0, 1, 2].map((loopIdx) => (
            <div key={`marquee-track-${loopIdx}`} className="flex shrink-0">
              {ABOUT_GALLERY_TILES.map((tile, idx) => {
                const targetWp = WAYPOINTS[tile.waypointId] || WAYPOINTS[0];
                return (
                  <div key={`about-tile-${loopIdx}-${idx}`} className="pr-4 md:pr-5 shrink-0">
                    <button
                      onClick={() => onSelectWaypoint(targetWp)}
                      aria-label={`View ${targetWp.title} in 3D`}
                      className="group relative w-[240px] sm:w-[270px] md:w-[300px] lg:w-[320px] aspect-square block overflow-hidden border border-[#D8D1C7] bg-[#EAE4DC] cursor-pointer focus:outline-none"
                    >
                      <Image
                        src={tile.src}
                        alt={tile.alt}
                        fill
                        priority={loopIdx === 0}
                        sizes="(max-width: 768px) 240px, 320px"
                        className="object-cover transition-opacity duration-300 group-hover:opacity-90"
                      />
                    </button>
                  </div>
                );
              })}
            </div>
          ))}
        </div>
      </div>

      {/* 4 Separated Warm Stone Stats Cards */}
      <div className="max-w-6xl mx-auto px-6 mt-16 md:mt-20">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-5">
          {RESIDENCE_STATS.map((stat) => (
            <div
              key={stat.tag}
              className="bg-[#EAE4DC] border border-[#D8D1C7]/70 p-6 md:p-8 min-h-[200px] md:min-h-[225px] flex flex-col justify-between"
            >
              <div className="flex-1 flex items-center justify-center">
                <div className="inline-flex items-start gap-1">
                  <span className="font-sans text-5xl md:text-6xl font-semibold leading-[1.0] tracking-[-0.03em] tabular-nums text-[#181818]">
                    {stat.value}
                  </span>
                  <span className="font-sans text-[11px] font-medium text-[#181818] mt-1">
                    {stat.tag}
                  </span>
                </div>
              </div>
              <p className="text-[12px] md:text-[13px] text-[#5C5852] leading-[1.6] text-left">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
