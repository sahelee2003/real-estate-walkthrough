"use client";

import React from "react";

interface HeaderProps {
  isAssemblyComplete: boolean;
  assemblyStageNumber: string;
  activeSpaceIndex: string;
  activeSpaceTitle: string;
  isViewingFooter: boolean;
  onScrollToStart: () => void;
  onScrollToDirectory: () => void;
  onScrollToInquire: () => void;
  onOpenSpecs: () => void;
  onOpenArchitecture: () => void;
  onOpenInteriors: () => void;
}

export function Header({
  isAssemblyComplete,
  assemblyStageNumber,
  activeSpaceIndex,
  activeSpaceTitle,
  isViewingFooter,
  onScrollToStart,
  onScrollToDirectory,
  onScrollToInquire,
  onOpenSpecs,
  onOpenArchitecture,
  onOpenInteriors,
}: HeaderProps) {
  return (
    <header className="fixed top-0 left-0 right-0 h-[68px] z-40 bg-[#F3EFEA]/92 backdrop-blur-xs border-b border-[#D8D1C7] flex items-center justify-between px-5 md:px-10 transition-colors duration-200 select-none">
      {/* Studio Wordmark & Residence Identification */}
      <div className="flex items-center gap-5">
        <button
          onClick={onScrollToStart}
          className="text-left group cursor-pointer"
        >
          <div className="text-[13px] md:text-[14px] font-semibold tracking-[0.14em] text-[#181818] uppercase">
            ATELIER FORM
          </div>
          <div className="text-[10px] tracking-[0.08em] text-[#5C5852] font-normal uppercase hidden sm:block">
            RESIDENCE 04 · LUGANO
          </div>
        </button>

        {/* Live Spatial / Construction Status Indicator */}
        <div className="hidden lg:flex items-center gap-2.5 pl-5 border-l border-[#D8D1C7] text-[10px] tracking-[0.12em] text-[#5C5852] uppercase tabular-nums">
          <span className="w-1.5 h-1.5 bg-[#181818] inline-block" />
          {!isAssemblyComplete ? (
            <span>ASSEMBLING STRUCTURE · STAGE {assemblyStageNumber} / 06</span>
          ) : isViewingFooter ? (
            <span>ARCHITECTURAL DOSSIER · OVERVIEW</span>
          ) : (
            <span className="text-[#181818] font-medium">
              SPACE {activeSpaceIndex} / 07 · {activeSpaceTitle}
            </span>
          )}
          <span className="text-[#9E988E]">· 46°00&apos;N 8°57&apos;E</span>
        </div>
      </div>

      {/* Primary Website Navigation Links */}
      <nav className="flex items-center gap-4 md:gap-7 text-[11px] md:text-[12px] tracking-[0.06em] uppercase font-medium text-[#181818]">
        <button
          onClick={onOpenArchitecture}
          className="cursor-pointer hover:underline underline-offset-4 decoration-1 decoration-[#181818] text-[#5C5852] hover:text-[#181818] transition-colors hidden sm:inline"
        >
          Architecture
        </button>
        <button
          onClick={onOpenInteriors}
          className="cursor-pointer hover:underline underline-offset-4 decoration-1 decoration-[#181818] text-[#5C5852] hover:text-[#181818] transition-colors hidden md:inline"
        >
          Interiors
        </button>
        <button
          onClick={onOpenSpecs}
          className="cursor-pointer hover:underline underline-offset-4 decoration-1 decoration-[#181818] text-[#5C5852] hover:text-[#181818] transition-colors hidden sm:inline"
        >
          Specs
        </button>
        <button
          onClick={onScrollToDirectory}
          className="cursor-pointer hover:underline underline-offset-4 decoration-1 decoration-[#181818] text-[#5C5852] hover:text-[#181818] transition-colors"
        >
          Spaces
        </button>
        <button
          onClick={onScrollToInquire}
          className="cursor-pointer px-3.5 py-2 border border-[#181818] bg-[#181818] text-[#F3EFEA] hover:bg-transparent hover:text-[#181818] rounded-none text-[10px] tracking-[0.14em] uppercase font-medium transition-colors"
        >
          Book Viewing
        </button>
      </nav>
    </header>
  );
}
