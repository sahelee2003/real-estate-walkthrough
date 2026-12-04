"use client";

import React, { useState } from "react";
import Image from "next/image";

interface ServicesSectionProps {
  onOpenInteriors: () => void;
}

const SERVICES = [
  {
    num: "(01)",
    title: "Structural Shell",
    description:
      "Fair-faced CEM III/B cast concrete columns, slabs, and perimeter shear walls poured with razor-thin panel reveals for thermal mass and enduring clarity.",
    image: "/images/shell-concrete.jpg",
  },
  {
    num: "(02)",
    title: "Interior Architecture",
    description:
      "We shape calm interior volumes—pairing warm limestone plaster with recessed shadow-gap reveals so every room breathes natural daylight.",
    image: "/images/staged-living.jpg",
  },
  {
    num: "(03)",
    title: "Custom Millwork & Furniture",
    description:
      "52-slat fluted walnut headboard joinery, floating solid white-oak staircase treads, sculpted counter stools, and tailored Belgian linen upholstery.",
    image: "/images/master-walnut.jpg",
  },
  {
    num: "(04)",
    title: "Architectural Design",
    description:
      "Sectional interlock between the 6.4-meter living pavilion and the cantilevered master terrace, shaded by calculated 180mm alpine cedar louvers.",
    image: "/images/kitchen-quartz.jpg",
  },
  {
    num: "(05)",
    title: "Landscape & Courtyard",
    description:
      "Structured basalt gravel rockeries, inlaid architectural turf, natural boulders, tall Italian cypresses, and a tranquil slate reflecting basin.",
    image: "/images/exterior-courtyard.jpg",
  },
  {
    num: "(06)",
    title: "Space Planning",
    description:
      "Every threshold aligns to a continuous 1.2-meter Swiss planning grid connecting ground-floor entertaining directly to the upper gallery and terrace.",
    image: "/images/staged-living.jpg",
  },
];

export function ServicesSection({ onOpenInteriors }: ServicesSectionProps) {
  const [activeServiceIdx, setActiveServiceIdx] = useState(0);

  return (
    <section
      id="services"
      className="container mx-auto px-6 py-24 md:py-32 border-b border-[#D8D1C7]"
    >
      {/* Top Editorial Display Title aligned with ABOUT typography */}
      <div className="max-w-5xl mx-auto">
        <div className="flex flex-wrap items-end justify-between gap-6 mb-14 md:mb-16">
          <h2 className="font-serif text-[clamp(3.2rem,6vw,5.2rem)] leading-[1.08] font-normal uppercase tracking-[-0.02em] text-[#181818]">
            OUR SERVICE
          </h2>
          <button
            onClick={onOpenInteriors}
            className="cursor-pointer px-4 py-2 border border-[#D8D1C7] hover:border-[#181818] text-[11px] tracking-[0.14em] uppercase font-medium text-[#181818] transition-colors"
          >
            Material Specifications →
          </button>
        </div>

        {/* Two-Column PrimeDecor Structure in Strict Cormorant Garamond + Open Sans */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-start">
          {/* Left Column: Entire Portrait + OUR METHOD + Copy sliding together as one card */}
          <div className="lg:col-span-4">
            <div className="w-[240px] sm:w-[260px] lg:w-full max-w-[280px] h-[510px] sm:h-[530px] overflow-hidden">
              <div
                className="w-full h-full flex flex-col will-change-transform"
                style={{
                  transform: `translate3d(0, -${activeServiceIdx * 100}%, 0)`,
                  transition: "transform 650ms cubic-bezier(0.22, 1, 0.36, 1)",
                }}
              >
                {SERVICES.map((srv) => (
                  <div key={srv.num} className="w-full h-full shrink-0 flex flex-col">
                    <button
                      onClick={onOpenInteriors}
                      aria-label={`Inspect ${srv.title} material specifications`}
                      className="group relative w-full h-[310px] sm:h-[330px] shrink-0 block overflow-hidden border border-[#D8D1C7] bg-[#EAE4DC] cursor-pointer focus:outline-none"
                    >
                      <Image
                        src={srv.image}
                        alt={srv.title}
                        fill
                        sizes="(max-width: 1024px) 260px, 280px"
                        className="object-cover transition-opacity duration-200 group-hover:opacity-90"
                      />
                    </button>

                    <h3 className="font-serif text-xl md:text-2xl font-normal uppercase tracking-[0.03em] text-[#181818] mt-5 mb-2">
                      OUR METHOD
                    </h3>
                    <p className="text-[13px] md:text-[14px] leading-[1.68] text-[#5C5852]">
                      {srv.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: Large Typographic Disciplines with Superscript Index Numbers */}
          <div className="lg:col-span-8 divide-y divide-[#D8D1C7] border-b border-[#D8D1C7]">
            {SERVICES.map((srv, idx) => {
              const isSelected = activeServiceIdx === idx;
              return (
                <button
                  key={srv.num}
                  onClick={() => setActiveServiceIdx(idx)}
                  onMouseEnter={() => setActiveServiceIdx(idx)}
                  className="w-full cursor-pointer py-5 md:py-6 flex items-baseline justify-start text-left group transition-colors"
                >
                  <h3
                    className={`font-serif text-[clamp(2rem,4vw,3.4rem)] leading-[1.1] font-normal tracking-[-0.015em] transition-colors ${
                      isSelected ? "text-[#181818]" : "text-[#6E675F] group-hover:text-[#181818]"
                    }`}
                  >
                    {srv.title}
                    <sup className="font-sans text-[13px] md:text-[15px] font-normal tracking-[0.02em] tabular-nums ml-2 align-super text-[#5C5852]">
                      {srv.num}
                    </sup>
                  </h3>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
