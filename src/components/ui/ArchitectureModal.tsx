"use client";

import React from "react";

interface ArchitectureModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function ArchitectureModal({ isOpen, onClose }: ArchitectureModalProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 md:p-10 bg-[#181818]/40 backdrop-blur-xs">
      <div
        data-lenis-prevent
        className="relative w-full max-w-3xl max-h-[85vh] overflow-y-auto bg-[#F3EFEA] border border-[#D8D1C7] shadow-none p-6 sm:p-10 text-[#181818]"
      >
        {/* Header */}
        <div className="flex items-start justify-between pb-6 border-b border-[#D8D1C7]">
          <div>
            <div className="text-[11px] tracking-[0.14em] uppercase text-[#5C5852] mb-1">
              ARCHITECTURAL PHILOSOPHY & CONCEPT
            </div>
            <h2 className="font-serif text-2xl sm:text-3xl font-normal tracking-[-0.02em] uppercase">
              THE LOGIC OF MONOLITH & LIGHT
            </h2>
            <p className="text-[13px] text-[#5C5852] mt-1">
              Atelier Form · Design Principles
            </p>
          </div>
          <button
            onClick={onClose}
            className="cursor-pointer border border-[#D8D1C7] hover:border-[#181818] px-3 py-1 text-[12px] tracking-[0.08em] uppercase transition-colors"
          >
            CLOSE [ESC]
          </button>
        </div>

        {/* Content Body */}
        <div className="mt-8 space-y-6 text-[14px] leading-relaxed text-[#181818]">
          <p>
            Residence 04 was conceived not as an object placed onto the earth, but as an excavation
            of space out of mass. Rooted in the principles of Nordic Brutalism and Swiss alpine
            material honesty, the structural geometry balances monolithic raw concrete with warm,
            tactile cedar louvers.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-4 border-t border-[#EAE4DC]">
            <div>
              <div className="text-[11px] tracking-[0.1em] uppercase text-[#5C5852] font-medium mb-1">
                01 / THE 1.2M MODULAR GRID
              </div>
              <p className="text-[13px] text-[#5C5852]">
                Every element—from structural column spacing (4.8m on center) to floor-to-ceiling
                glass mullions, ceiling coffers, and travertine paver joints—conforms rigorously
                to a 1.2-meter planning module.
              </p>
            </div>
            <div>
              <div className="text-[11px] tracking-[0.1em] uppercase text-[#5C5852] font-medium mb-1">
                02 / THE DIURNAL LIGHTWELL
              </div>
              <p className="text-[13px] text-[#5C5852]">
                A 7-meter vertical void crowned with an overhead continuous glazed light aperture
                channels shifting solar shafts down across the cantilevered white-oak stair treads,
                transforming interior light into a dynamic chronometer.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-4 border-t border-[#EAE4DC]">
            <div>
              <div className="text-[11px] tracking-[0.1em] uppercase text-[#5C5852] font-medium mb-1">
                03 / SECTIONAL INTERLOCK
              </div>
              <p className="text-[13px] text-[#5C5852]">
                The double-height living room (6.4m clear height) interlocks seamlessly with the
                cantilevered upper master suite terrace, creating visual diagonals and cross-ventilation
                breezeways across the residence.
              </p>
            </div>
            <div>
              <div className="text-[11px] tracking-[0.1em] uppercase text-[#5C5852] font-medium mb-1">
                04 / HYDRO-REFLECTIVE FORECOURT
              </div>
              <p className="text-[13px] text-[#5C5852]">
                The 12-meter basalt reflection pool bounces ripple-softened sunlight onto the fair-faced
                concrete ceiling planes, grounding the heavy mass in aqueous stillness.
              </p>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="mt-8 pt-4 border-t border-[#D8D1C7] flex justify-between text-[11px] text-[#5C5852] uppercase tracking-[0.04em]">
          <span>CURATED BY ATELIER FORM ARCHIVE</span>
          <span>GENEVA · ZURICH · COPENHAGEN</span>
        </div>
      </div>
    </div>
  );
}
