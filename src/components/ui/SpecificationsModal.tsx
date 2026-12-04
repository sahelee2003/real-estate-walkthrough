"use client";

import React from "react";
import { ARCHITECTURAL_SPECS } from "@/types";

interface SpecificationsModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function SpecificationsModal({ isOpen, onClose }: SpecificationsModalProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 md:p-10 bg-[#181818]/40 backdrop-blur-xs">
      <div
        data-lenis-prevent
        className="relative w-full max-w-4xl max-h-[88vh] overflow-y-auto bg-[#F3EFEA] border border-[#D8D1C7] shadow-none p-6 sm:p-10 text-[#181818]"
      >
        {/* Header */}
        <div className="flex items-start justify-between pb-6 border-b border-[#D8D1C7]">
          <div>
            <div className="text-[11px] tracking-[0.14em] uppercase text-[#5C5852] mb-1">
              TECHNICAL SPECIFICATIONS SCHEDULE
            </div>
            <h2 className="font-serif text-2xl sm:text-3xl font-normal tracking-[-0.02em] uppercase">
              RESIDENCE 04 — SPECIFICATION MATRIX
            </h2>
            <p className="text-[13px] text-[#5C5852] mt-1">
              Atelier Form · Swiss Cantonal Building Code Standard SIA 118 / 380-1
            </p>
          </div>
          <button
            onClick={onClose}
            className="cursor-pointer border border-[#D8D1C7] hover:border-[#181818] px-3 py-1 text-[12px] tracking-[0.08em] uppercase transition-colors"
          >
            CLOSE [ESC]
          </button>
        </div>

        {/* Specifications Categories Grid */}
        <div className="mt-8 space-y-10">
          {ARCHITECTURAL_SPECS.map((cat, idx) => (
            <div key={idx}>
              <h3 className="font-sans text-[12px] tracking-[0.1em] font-medium uppercase text-[#5C5852] pb-2 border-b border-[#D8D1C7] mb-4">
                {cat.category}
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-3">
                {cat.items.map((item, i) => (
                  <div
                    key={i}
                    className="flex items-baseline justify-between py-1.5 border-b border-[#EAE4DC] text-[13px]"
                  >
                    <span className="text-[#5C5852] font-normal">{item.label}</span>
                    <span className="text-[#181818] font-medium text-right tabular-nums ml-4">
                      {item.value}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Room Area Schedule Table */}
        <div className="mt-10 pt-6 border-t border-[#D8D1C7]">
          <h3 className="font-sans text-[12px] tracking-[0.1em] font-medium uppercase text-[#5C5852] mb-4">
            PROGRAMMATIC AREA SCHEDULE (NET INTERNAL AREA)
          </h3>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-[12px] border-collapse">
              <thead>
                <tr className="border-b border-[#D8D1C7] text-[#5C5852] uppercase tracking-[0.06em]">
                  <th className="py-2 font-normal">Level</th>
                  <th className="py-2 font-normal">Space / Program</th>
                  <th className="py-2 font-normal">Ceiling Ht</th>
                  <th className="py-2 font-normal">Floor Finish</th>
                  <th className="py-2 font-normal text-right">Area (m²)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#EAE4DC] tabular-nums">
                <tr>
                  <td className="py-2 text-[#5C5852]">Level 00</td>
                  <td className="py-2 font-medium">Double-Height Living Pavilion</td>
                  <td className="py-2 text-[#5C5852]">6.40 m</td>
                  <td className="py-2 text-[#5C5852]">Roman Silver Travertine</td>
                  <td className="py-2 font-medium text-right">64.0 m²</td>
                </tr>
                <tr>
                  <td className="py-2 text-[#5C5852]">Level 00</td>
                  <td className="py-2 font-medium">Kitchen & Dining Pavilion</td>
                  <td className="py-2 text-[#5C5852]">3.20 m</td>
                  <td className="py-2 text-[#5C5852]">Roman Silver Travertine</td>
                  <td className="py-2 font-medium text-right">46.5 m²</td>
                </tr>
                <tr>
                  <td className="py-2 text-[#5C5852]">Level 00</td>
                  <td className="py-2 font-medium">Staircase Lightwell Gallery</td>
                  <td className="py-2 text-[#5C5852]">7.00 m</td>
                  <td className="py-2 text-[#5C5852]">White Oak Cantilever Treads</td>
                  <td className="py-2 font-medium text-right">14.7 m²</td>
                </tr>
                <tr>
                  <td className="py-2 text-[#5C5852]">Level 01</td>
                  <td className="py-2 font-medium">Master Suite & Balcony</td>
                  <td className="py-2 text-[#5C5852]">2.95 m</td>
                  <td className="py-2 text-[#5C5852]">Oiled Danish Oak / Cedar Deck</td>
                  <td className="py-2 font-medium text-right">50.7 m²</td>
                </tr>
                <tr>
                  <td className="py-2 text-[#5C5852]">Level 01</td>
                  <td className="py-2 font-medium">Upper Studio & Guest Gallery</td>
                  <td className="py-2 text-[#5C5852]">2.95 m</td>
                  <td className="py-2 text-[#5C5852]">Oiled Danish Oak</td>
                  <td className="py-2 font-medium text-right">42.0 m²</td>
                </tr>
                <tr>
                  <td className="py-2 text-[#5C5852]">Exterior</td>
                  <td className="py-2 font-medium">Reflection Pool & Sun Terrace</td>
                  <td className="py-2 text-[#5C5852]">—</td>
                  <td className="py-2 text-[#5C5852]">Honed Travertine & Basalt</td>
                  <td className="py-2 font-medium text-right">171.0 m²</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* Footer Note */}
        <div className="mt-8 pt-4 border-t border-[#D8D1C7] flex flex-wrap items-center justify-between text-[11px] text-[#5C5852] tracking-[0.04em]">
          <span>DRAWING REF: AF-2026-RES04-A01</span>
          <span>REVISION: C · FOR TENDER AND CONSTRUCTION</span>
        </div>
      </div>
    </div>
  );
}
