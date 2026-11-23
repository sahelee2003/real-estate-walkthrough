"use client";

import React, { useState } from "react";

interface ColorPatchesBarProps {
  timeOfDay: "dawn" | "day" | "golden" | "dusk";
  onSelectTimeOfDay: (time: "dawn" | "day" | "golden" | "dusk") => void;
}

export function ColorPatchesBar({
  timeOfDay,
  onSelectTimeOfDay,
}: ColorPatchesBarProps) {
  const [hoveredPatch, setHoveredPatch] = useState<string | null>(null);

  const patches = [
    {
      id: "dawn" as const,
      name: "Dawn",
      time: "07:00 CEST",
      color: "#F4C095",
      desc: "Soft low-angle morning sunrise with warm amber reflections",
    },
    {
      id: "day" as const,
      name: "Midday",
      time: "13:00 CEST",
      color: "#FAF8F5",
      desc: "Crisp overhead daylight casting clean vertical architectural shadows",
    },
    {
      id: "golden" as const,
      name: "Golden Hour",
      time: "17:30 CEST",
      color: "#DDA15E",
      desc: "Warm raking golden sunlight penetrating deep into the interior void",
    },
    {
      id: "dusk" as const,
      name: "Dusk",
      time: "20:30 CEST",
      color: "#5B4B49",
      desc: "Atmospheric twilight silhouette with glowing interior cove warmth",
    },
  ];

  return (
    <div className="fixed bottom-7 left-1/2 -translate-x-1/2 z-30 select-none">
      <div className="flex items-center gap-2 bg-[#F3EFEA] border border-[#D8D1C7] px-3.5 py-2 rounded-none shadow-xs">
        <span className="text-[10px] tracking-[0.14em] uppercase text-[#5C5852] font-medium mr-1.5">
          SOLAR ATMOSPHERE
        </span>

        <div className="flex items-center gap-2">
          {patches.map((patch) => {
            const isSelected = timeOfDay === patch.id;
            const isHovered = hoveredPatch === patch.id;

            return (
              <div
                key={patch.id}
                className="relative flex flex-col items-center"
                onMouseEnter={() => setHoveredPatch(patch.id)}
                onMouseLeave={() => setHoveredPatch(null)}
              >
                {/* Sharp Architectural Square Swatch (ROUNDED-NONE) */}
                <button
                  onClick={() => onSelectTimeOfDay(patch.id)}
                  aria-label={`Select ${patch.name} solar atmosphere`}
                  className={`w-6 h-6 rounded-none cursor-pointer transition-all relative border flex items-center justify-center ${
                    isSelected
                      ? "border-[#181818] ring-1 ring-[#181818] ring-offset-1 ring-offset-[#F3EFEA]"
                      : "border-[#D8D1C7] hover:border-[#181818] opacity-85 hover:opacity-100"
                  }`}
                  style={{
                    backgroundColor: patch.color,
                  }}
                >
                  {/* Subtle Center Marker for Selected State */}
                  {isSelected && (
                    <span className="w-1.5 h-1.5 rounded-none bg-[#181818]" />
                  )}
                </button>

                {/* Hover Flyout Card Above the Patch */}
                {isHovered && (
                  <div className="absolute bottom-9 left-1/2 -translate-x-1/2 z-40 bg-[#F3EFEA] border border-[#D8D1C7] px-3 py-1.5 shadow-sm rounded-none whitespace-nowrap pointer-events-none min-w-[190px] text-center">
                    <div className="flex items-center justify-between text-[9px] tracking-[0.14em] uppercase text-[#888278] pb-1 border-b border-[#EAE4DC] mb-1">
                      <span>SOLAR AMBIANCE</span>
                      <span className="font-mono tabular-nums">{patch.time}</span>
                    </div>
                    <div className="text-[11px] tracking-[0.04em] font-medium uppercase text-[#181818]">
                      {patch.name}
                    </div>
                    <div className="text-[10px] text-[#5C5852] mt-0.5 leading-snug">
                      {patch.desc}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
