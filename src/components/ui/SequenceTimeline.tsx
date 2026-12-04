"use client";

import React, { useState } from "react";
import { STAGES } from "@/types";

interface SequenceTimelineProps {
  currentStageId: number;
  stageProgress: number; // 0.0 to 5.0
  onNavigateToStage: (stageIndex: number) => void;
}

export function SequenceTimeline({
  currentStageId,
  stageProgress,
  onNavigateToStage,
}: SequenceTimelineProps) {
  const [hoveredStageId, setHoveredStageId] = useState<number | null>(null);

  // Calculate active notch position along the timeline (0% to 100%)
  const clampedProgress = Math.max(0, Math.min(5, stageProgress));
  const progressPercent = (clampedProgress / 5.0) * 100;

  return (
    <div className="fixed left-6 md:left-10 top-1/2 -translate-y-1/2 z-30 select-none">
      <div className="relative flex flex-col items-start">
        {/* Top Header Label */}
        <div className="flex items-center gap-2 mb-6 pl-1">
          <span className="w-1.5 h-1.5 bg-[#181818]" />
          <span className="text-[10px] tracking-[0.16em] uppercase text-[#5C5852] font-medium">
            SEQUENCE
          </span>
          <span className="text-[9px] tracking-[0.1em] text-[#A59F96] font-sans tabular-nums">
            {Math.round((clampedProgress / 5.0) * 100)}%
          </span>
        </div>

        {/* Vertical Timeline Axis with Interactive Nodes */}
        <div className="relative pl-1 py-1">
          {/* Continuous Hairline Rail */}
          <div className="absolute left-[3px] top-0 bottom-0 w-[1px] bg-[#D8D1C7]" />

          {/* Smooth Real-Time Progress Fill Line */}
          <div
            className="absolute left-[3px] top-0 w-[1px] bg-[#181818] transition-all duration-75"
            style={{ height: `${progressPercent}%` }}
          />

          {/* Active Gliding Notch */}
          <div
            className="absolute left-[1px] w-[5px] h-[5px] bg-[#181818] transition-all duration-100 ease-out -translate-y-1/2 shadow-xs"
            style={{ top: `${progressPercent}%` }}
          />

          {/* Stage Items */}
          <div className="flex flex-col gap-6 relative">
            {STAGES.map((stage) => {
              const isActive = currentStageId === stage.id;
              const isHovered = hoveredStageId === stage.id;

              return (
                <div
                  key={stage.id}
                  className="relative flex items-center group cursor-pointer"
                  onMouseEnter={() => setHoveredStageId(stage.id)}
                  onMouseLeave={() => setHoveredStageId(null)}
                  onClick={() => onNavigateToStage(stage.id)}
                >
                  {/* Tick Marker on the Rail */}
                  <div
                    className={`w-[7px] h-[1px] transition-colors ${
                      isActive ? "bg-[#181818]" : "bg-[#D8D1C7] group-hover:bg-[#181818]"
                    }`}
                  />

                  {/* Stage Number */}
                  <span
                    className={`ml-3 text-[12px] font-normal tracking-[0.08em] tabular-nums transition-colors ${
                      isActive
                        ? "text-[#181818] font-medium"
                        : "text-[#888278] group-hover:text-[#181818]"
                    }`}
                  >
                    {stage.stageNumber}
                  </span>

                  {/* Architectural Hover Flyout Card */}
                  {isHovered && (
                    <div className="absolute left-14 top-1/2 -translate-y-1/2 z-40 bg-[#F3EFEA] border border-[#D8D1C7] px-3 py-1.5 shadow-none whitespace-nowrap pointer-events-none transition-all">
                      <div className="text-[9px] tracking-[0.14em] uppercase text-[#888278]">
                        STAGE {stage.stageNumber}
                      </div>
                      <div className="text-[12px] tracking-[0.04em] font-medium uppercase text-[#181818]">
                        {stage.headline}
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Bottom Technical Coordinate Footer */}
        <div className="mt-6 pl-1 text-[9px] tracking-[0.1em] text-[#888278] uppercase font-sans">
          <span>SCALE 1:100</span>
        </div>
      </div>
    </div>
  );
}
