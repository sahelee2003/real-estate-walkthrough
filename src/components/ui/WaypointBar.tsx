"use client";

import React from "react";
import { WAYPOINTS, Waypoint } from "@/types";

interface WaypointBarProps {
  activeWaypointId: number;
  isInteractive: boolean;
  cutawayActive: boolean;
  timeOfDay: "dawn" | "day" | "golden" | "dusk";
  onSelectWaypoint: (waypoint: Waypoint) => void;
  onToggleInteractive: () => void;
  onToggleCutaway: () => void;
  onSelectTimeOfDay: (time: "dawn" | "day" | "golden" | "dusk") => void;
}

export function WaypointBar({
  activeWaypointId,
  isInteractive,
  cutawayActive,
  timeOfDay,
  onSelectWaypoint,
  onToggleInteractive,
  onToggleCutaway,
  onSelectTimeOfDay,
}: WaypointBarProps) {
  const activeWaypoint = WAYPOINTS.find((w) => w.id === activeWaypointId) || WAYPOINTS[0];

  return (
    <div className="fixed bottom-0 left-0 right-0 z-40 bg-[#F3EFEA] border-t border-[#D8D1C7] select-none">
      {/* Top Meta Hairline Ribbon: Active Space Detail & Control Strip */}
      <div className="flex flex-wrap items-center justify-between px-6 md:px-12 py-2 border-b border-[#D8D1C7] text-[11px] tracking-[0.06em] text-[#5C5852] uppercase">
        <div className="flex items-center gap-4">
          <span className="text-[#181818] font-medium">
            SPACE {activeWaypoint.index} / 06 — {activeWaypoint.title.toUpperCase()}
          </span>
          <span className="hidden sm:inline-block text-[#A59F96]">|</span>
          <span className="hidden sm:inline-block tabular-nums">
            {activeWaypoint.dimensions}
          </span>
          <span className="hidden md:inline-block text-[#A59F96]">|</span>
          <span className="hidden md:inline-block">
            {activeWaypoint.materials.join(" · ")}
          </span>
        </div>

        {/* Tactical Architectural Quick Controls */}
        <div className="flex items-center gap-4 mt-1 sm:mt-0">
          {/* Section Cutaway Toggle */}
          <button
            onClick={onToggleCutaway}
            className={`cursor-pointer px-2 py-0.5 border text-[10px] tracking-[0.08em] transition-colors ${
              cutawayActive
                ? "border-[#181818] bg-[#181818] text-[#F3EFEA]"
                : "border-[#D8D1C7] text-[#5C5852] hover:border-[#181818] hover:text-[#181818]"
            }`}
          >
            SECTION CUTAWAY: {cutawayActive ? "OPEN" : "CLOSED"}
          </button>

          {/* Time of Day Sun Matrix */}
          <div className="hidden lg:flex items-center gap-1 text-[10px] tracking-[0.08em]">
            <span className="mr-1 text-[#A59F96]">SOLAR:</span>
            {(["dawn", "day", "golden", "dusk"] as const).map((t) => (
              <button
                key={t}
                onClick={() => onSelectTimeOfDay(t)}
                className={`cursor-pointer px-1.5 py-0.5 border uppercase transition-colors ${
                  timeOfDay === t
                    ? "border-[#181818] bg-[#181818] text-[#F3EFEA]"
                    : "border-[#D8D1C7] text-[#5C5852] hover:border-[#181818] hover:text-[#181818]"
                }`}
              >
                {t}
              </button>
            ))}
          </div>

          {/* Mode Switcher */}
          <button
            onClick={onToggleInteractive}
            className={`cursor-pointer px-2.5 py-0.5 border text-[10px] tracking-[0.08em] uppercase transition-colors ${
              isInteractive
                ? "border-[#181818] bg-[#181818] text-[#F3EFEA]"
                : "border-[#D8D1C7] text-[#181818] hover:border-[#181818]"
            }`}
          >
            {isInteractive ? "MODE: 360° WALKTHROUGH" : "MODE: TIMELINE"}
          </button>
        </div>
      </div>

      {/* Waypoints Selection Matrix: Clean Hairline Architecture Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 divide-x divide-y sm:divide-y-0 divide-[#D8D1C7]">
        {WAYPOINTS.map((wp) => {
          const isActive = isInteractive && activeWaypointId === wp.id;
          return (
            <button
              key={wp.id}
              onClick={() => onSelectWaypoint(wp)}
              className={`text-left p-3 md:p-3.5 transition-colors cursor-pointer group ${
                isActive
                  ? "bg-[#EAE4DC] border-b-2 border-b-[#181818]"
                  : "bg-[#F3EFEA] hover:bg-[#ECE6DE]"
              }`}
            >
              <div className="flex items-center justify-between text-[11px] tabular-nums tracking-[0.06em] text-[#5C5852] mb-1">
                <span className={isActive ? "text-[#181818] font-medium" : ""}>
                  {wp.index}
                </span>
                <span className="text-[10px] tracking-[0.04em] uppercase text-[#888278]">
                  {wp.area.split("—")[0].trim()}
                </span>
              </div>
              <div
                className={`text-[12px] md:text-[13px] tracking-[0.02em] leading-snug truncate ${
                  isActive
                    ? "text-[#181818] font-medium"
                    : "text-[#181818] group-hover:underline underline-offset-4 decoration-1 decoration-[#181818]"
                }`}
              >
                {wp.title}
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
