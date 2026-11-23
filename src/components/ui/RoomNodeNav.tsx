"use client";

import React, { useState } from "react";
import {
  Compass,
  Sofa,
  Utensils,
  Layers,
  BedDouble,
  BookOpen,
  Trees,
  LucideIcon,
} from "lucide-react";
import { WAYPOINTS, Waypoint } from "@/types";

interface RoomNodeNavProps {
  activeWaypointId: number;
  cutawayActive: boolean;
  onSelectWaypoint: (waypoint: Waypoint) => void;
  onToggleCutaway: () => void;
}

// 7 Section icons mapping to each curated space
const WAYPOINT_ICONS: Record<number, LucideIcon> = {
  0: Compass,
  1: Sofa,
  2: Utensils,
  3: Layers,
  4: BedDouble,
  5: BookOpen,
  6: Trees,
};

export function RoomNodeNav({
  activeWaypointId,
  cutawayActive,
  onSelectWaypoint,
  onToggleCutaway,
}: RoomNodeNavProps) {
  const [hoveredWaypointId, setHoveredWaypointId] = useState<number | null>(null);
  const [hoveredCutaway, setHoveredCutaway] = useState(false);

  return (
    <div className="fixed right-6 md:right-8 top-1/2 -translate-y-1/2 z-30 select-none">
      <div className="flex flex-col items-center">
        {/* =============================================================== */}
        {/* SECTION CUTAWAY TOGGLE TAB (SHARP ARCHITECTURAL TAB)            */}
        {/* =============================================================== */}
        <div
          className="relative mb-4 flex justify-end w-full"
          onMouseEnter={() => setHoveredCutaway(true)}
          onMouseLeave={() => setHoveredCutaway(false)}
        >
          <button
            onClick={onToggleCutaway}
            className={`cursor-pointer px-2.5 py-1.5 rounded-none border text-[10px] tracking-[0.1em] uppercase transition-colors flex items-center gap-2 ${
              cutawayActive
                ? "bg-[#181818] text-[#F3EFEA] border-[#181818]"
                : "bg-[#F3EFEA] text-[#5C5852] border-[#D8D1C7] hover:border-[#181818] hover:text-[#181818] hover:bg-[#EAE4DC]"
            }`}
          >
            <span
              className={`w-1.5 h-1.5 rounded-none inline-block ${
                cutawayActive ? "bg-[#F3EFEA]" : "bg-[#181818]"
              }`}
            />
            <span className="font-medium whitespace-nowrap">
              CUTAWAY: {cutawayActive ? "OPEN" : "CLOSED"}
            </span>
          </button>

          {/* Cutaway Hover Flyout */}
          {hoveredCutaway && (
            <div className="absolute right-full mr-3.5 top-1/2 -translate-y-1/2 z-40 bg-[#F3EFEA] border border-[#D8D1C7] px-3.5 py-2 rounded-none whitespace-nowrap pointer-events-none">
              <div className="text-[9px] tracking-[0.14em] uppercase text-[#888278]">
                ARCHITECTURAL CROSS-SECTION
              </div>
              <div className="text-[11px] tracking-[0.04em] font-medium uppercase text-[#181818]">
                {cutawayActive ? "INTERIOR SECTION EXPOSED" : "CLICK TO RETRACT FACADE WALL"}
              </div>
            </div>
          )}
        </div>

        {/* =============================================================== */}
        {/* VERTICAL CIRCULAR ICON NAVIGATION RAIL (36PX ICONS ON 1PX LINE)  */}
        {/* =============================================================== */}
        <div className="relative flex flex-col items-center gap-3">
          {/* Continuous Vertical 1px Track Line */}
          <div className="absolute top-4 bottom-4 w-[1px] bg-[#D8D1C7] left-1/2 -translate-x-1/2 pointer-events-none" />

          {WAYPOINTS.map((wp) => {
            const isActive = activeWaypointId === wp.id;
            const isHovered = hoveredWaypointId === wp.id;
            const IconComponent = WAYPOINT_ICONS[wp.id] || Compass;

            return (
              <div
                key={wp.id}
                className="relative flex items-center justify-center z-10"
                onMouseEnter={() => setHoveredWaypointId(wp.id)}
                onMouseLeave={() => setHoveredWaypointId(null)}
              >
                {/* 36px Flat Circular Icon Button */}
                <button
                  onClick={() => onSelectWaypoint(wp)}
                  aria-label={wp.title}
                  className={`w-9 h-9 rounded-full cursor-pointer flex items-center justify-center transition-colors duration-200 border ${
                    isActive
                      ? "bg-[#181818] text-[#F3EFEA] border-[#181818]"
                      : "bg-[#F3EFEA] text-[#5C5852] border-[#D8D1C7] hover:border-[#181818] hover:text-[#181818] hover:bg-[#EAE4DC]"
                  }`}
                >
                  <IconComponent size={16} strokeWidth={1.5} />
                </button>

                {/* Sharp-edged Hairline Architectural Tooltip Label */}
                {isHovered && (
                  <div className="absolute right-full mr-3.5 top-1/2 -translate-y-1/2 z-40 bg-[#F3EFEA] border border-[#D8D1C7] p-3 rounded-none whitespace-nowrap pointer-events-none min-w-[210px] animate-in fade-in duration-150">
                    <div className="flex items-center justify-between text-[9px] tracking-[0.14em] uppercase text-[#888278] pb-1 border-b border-[#D8D1C7] mb-1.5">
                      <span className="font-mono tabular-nums">SPACE {wp.index} / 07</span>
                      <span className="font-mono tabular-nums text-[8px]">{wp.dimensions}</span>
                    </div>

                    <div className="text-[12px] tracking-[0.04em] font-medium uppercase text-[#181818]">
                      {wp.title}
                    </div>

                    <div className="text-[10px] text-[#5C5852] mt-0.5 line-clamp-1">
                      {wp.subtitle}
                    </div>

                    <div className="text-[9px] text-[#888278] tracking-[0.04em] border-t border-[#EAE4DC] pt-1.5 mt-2 flex items-center justify-between">
                      <span>{wp.area}</span>
                      <span className="text-[#181818] font-medium uppercase">VIEW SPACE →</span>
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
