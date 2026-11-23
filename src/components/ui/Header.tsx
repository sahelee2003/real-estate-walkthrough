"use client";

import React from "react";

interface HeaderProps {
  currentStageNumber: string;
  isInteractive: boolean;
  onNavigateToStage: (stageIndex: number) => void;
  onEnterWalkthrough: () => void;
  onOpenSpecs: () => void;
  onOpenArchitecture: () => void;
  onOpenInteriors: () => void;
}

export function Header({
  currentStageNumber,
  isInteractive,
  onNavigateToStage,
  onEnterWalkthrough,
  onOpenSpecs,
  onOpenArchitecture,
  onOpenInteriors,
}: HeaderProps) {
  return (
    <header className="fixed top-0 left-0 right-0 h-[72px] z-40 bg-[#F3EFEA]/95 backdrop-blur-sm border-b border-[#D8D1C7] flex items-center justify-between px-6 md:px-12 transition-colors duration-200">
      {/* Studio Wordmark & Residence Identification */}
      <div className="flex items-center gap-6">
        <button
          onClick={() => onNavigateToStage(0)}
          className="text-left group cursor-pointer"
        >
          <div className="text-[14px] md:text-[15px] font-medium tracking-[0.12em] text-[#181818] uppercase">
            ATELIER FORM
          </div>
          <div className="text-[11px] tracking-[0.06em] text-[#5C5852] font-normal uppercase hidden sm:block">
            RESIDENCE 04 · NORDIC BRUTALISM
          </div>
        </button>

        {/* Live Coordinate / Stage Status Indicator */}
        <div className="hidden lg:flex items-center gap-2 pl-6 border-l border-[#D8D1C7] text-[11px] tracking-[0.08em] text-[#5C5852] uppercase tabular-nums">
          <span className="w-1.5 h-1.5 bg-[#181818] inline-block" />
          {isInteractive ? "WALKTHROUGH ACTIVE · 360°" : `STAGE ${currentStageNumber} / 06`}
          <span className="text-[#A59F96]">· 46°00&apos;N 8°57&apos;E</span>
        </div>
      </div>

      {/* Primary Hairline Navigation Links */}
      <nav className="flex items-center gap-6 md:gap-9 text-[13px] tracking-[0.04em] font-normal text-[#181818]">
        <button
          onClick={onOpenArchitecture}
          className="cursor-pointer hover:underline underline-offset-4 decoration-1 decoration-[#181818] text-[#5C5852] hover:text-[#181818] transition-colors"
        >
          Architecture
        </button>
        <button
          onClick={onOpenInteriors}
          className="cursor-pointer hover:underline underline-offset-4 decoration-1 decoration-[#181818] text-[#5C5852] hover:text-[#181818] transition-colors"
        >
          Interiors
        </button>
        <button
          onClick={onEnterWalkthrough}
          className={`cursor-pointer hover:underline underline-offset-4 decoration-1 decoration-[#181818] transition-colors ${
            isInteractive
              ? "text-[#181818] font-medium underline underline-offset-4 decoration-1"
              : "text-[#5C5852] hover:text-[#181818]"
          }`}
        >
          Walkthrough
        </button>
        <button
          onClick={onOpenSpecs}
          className="cursor-pointer hover:underline underline-offset-4 decoration-1 decoration-[#181818] text-[#5C5852] hover:text-[#181818] transition-colors"
        >
          Specifications
        </button>
      </nav>
    </header>
  );
}
