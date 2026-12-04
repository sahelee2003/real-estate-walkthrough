"use client";

import React from "react";

interface InteriorsModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function InteriorsModal({ isOpen, onClose }: InteriorsModalProps) {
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
              INTERIOR ARCHITECTURE & FINISHES
            </div>
            <h2 className="font-serif text-2xl sm:text-3xl font-normal tracking-[-0.02em] uppercase">
              TACTILE MATERIALITY & MILLWORK
            </h2>
            <p className="text-[13px] text-[#5C5852] mt-1">
              Atelier Form · Interior Portfolio
            </p>
          </div>
          <button
            onClick={onClose}
            className="cursor-pointer border border-[#D8D1C7] hover:border-[#181818] px-3 py-1 text-[12px] tracking-[0.08em] uppercase transition-colors"
          >
            CLOSE [ESC]
          </button>
        </div>

        {/* Material Swatches Grid */}
        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-6">
          <div className="border border-[#D8D1C7] p-4 bg-[#EAE4DC]/60">
            <div className="w-full h-12 bg-[#C5C0B8] border border-[#D8D1C7] mb-3" />
            <div className="text-[11px] tracking-[0.1em] uppercase text-[#5C5852] mb-1">
              SURFACE 01
            </div>
            <h3 className="font-serif text-xl font-normal leading-[1.2] text-[#181818]">
              Fair-Faced Concrete (CEM III/B)
            </h3>
            <p className="text-[12px] text-[#5C5852] mt-1 leading-relaxed">
              Exposed board-marked structural massing with non-reflective matte mineral seal, providing thermal flywheel stability and acoustic absorption.
            </p>
          </div>

          <div className="border border-[#D8D1C7] p-4 bg-[#EAE4DC]/60">
            <div className="w-full h-12 bg-[#9A6847] border border-[#D8D1C7] mb-3" />
            <div className="text-[11px] tracking-[0.1em] uppercase text-[#5C5852] mb-1">
              SURFACE 02
            </div>
            <h3 className="font-serif text-xl font-normal leading-[1.2] text-[#181818]">
              Alpine Cedar Louver Screens
            </h3>
            <p className="text-[12px] text-[#5C5852] mt-1 leading-relaxed">
              Kiln-dried western red cedar treated with organic cold-pressed oils. Milled into 180mm deep vertical fins calibrated for low summer heat gain.
            </p>
          </div>

          <div className="border border-[#D8D1C7] p-4 bg-[#EAE4DC]/60">
            <div className="w-full h-12 bg-[#C2A783] border border-[#D8D1C7] mb-3" />
            <div className="text-[11px] tracking-[0.1em] uppercase text-[#5C5852] mb-1">
              SURFACE 03
            </div>
            <h3 className="font-serif text-xl font-normal leading-[1.2] text-[#181818]">
              Rift-Cut Swiss White Oak
            </h3>
            <p className="text-[12px] text-[#5C5852] mt-1 leading-relaxed">
              Quarter-sawn solid European oak cantilever treads, floating bed platforms, and custom floor-to-ceiling wardrobe joinery with concealed finger pulls.
            </p>
          </div>

          <div className="border border-[#D8D1C7] p-4 bg-[#EAE4DC]/60">
            <div className="w-full h-12 bg-[#DAD3C8] border border-[#D8D1C7] mb-3" />
            <div className="text-[11px] tracking-[0.1em] uppercase text-[#5C5852] mb-1">
              SURFACE 04
            </div>
            <h3 className="font-serif text-xl font-normal leading-[1.2] text-[#181818]">
              Honed Taj Mahal Quartzite
            </h3>
            <p className="text-[12px] text-[#5C5852] mt-1 leading-relaxed">
              Monolithic 4.2-meter kitchen island with book-matched waterfall miter joints, integrated stone basin, and recessed brushed gunmetal reveals.
            </p>
          </div>
        </div>

        {/* Footer */}
        <div className="mt-8 pt-4 border-t border-[#D8D1C7] flex justify-between text-[11px] text-[#5C5852] uppercase tracking-[0.04em]">
          <span>JOINERY CONTRACTOR: SCHWEIZER WERKSTÄTTE</span>
          <span>WARRANTY: 25-YEAR ARCHITECTURAL GUARANTEE</span>
        </div>
      </div>
    </div>
  );
}
