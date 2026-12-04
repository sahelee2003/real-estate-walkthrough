"use client";

import React from "react";
import { ArrowUp } from "lucide-react";
import { WAYPOINTS, Waypoint } from "@/types";

interface SiteFooterProps {
  onSelectWaypoint: (waypoint: Waypoint) => void;
  onOpenArchitecture: () => void;
  onOpenInteriors: () => void;
  onOpenSpecs: () => void;
}

export function SiteFooter({
  onSelectWaypoint,
  onOpenArchitecture,
  onOpenInteriors,
  onOpenSpecs,
}: SiteFooterProps) {
  return (
    <footer className="container mx-auto px-6 py-16 text-[#181818]">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 pb-14 border-b border-[#D8D1C7]">
        {/* (CONTACT) */}
        <div>
          <div className="text-[10px] tracking-[0.16em] uppercase text-[#5C5852] mb-4">
            (CONTACT)
          </div>
          <p className="text-[13px] leading-[1.7] text-[#181818]">
            Via Nassa 21, CH-6900 Lugano
            <br />
            <span className="tabular-nums">+41 91 555 04 00</span>
            <br />
            studio@atelierform.ch
          </p>
        </div>

        {/* (MENU) */}
        <div>
          <div className="text-[10px] tracking-[0.16em] uppercase text-[#5C5852] mb-4">
            (MENU)
          </div>
          <ul className="space-y-2 text-[13px] text-[#5C5852]">
            <li>
              <button
                onClick={() => onSelectWaypoint(WAYPOINTS[0])}
                className="cursor-pointer hover:text-[#181818] transition-colors"
              >
                3D Residence Tour
              </button>
            </li>
            <li>
              <a href="#about" className="hover:text-[#181818] transition-colors">
                About Us
              </a>
            </li>
            <li>
              <a href="#projects" className="hover:text-[#181818] transition-colors">
                Selected Spaces
              </a>
            </li>
            <li>
              <a href="#inquire" className="hover:text-[#181818] transition-colors">
                Private Viewing
              </a>
            </li>
          </ul>
        </div>

        {/* (DOSSIERS) */}
        <div>
          <div className="text-[10px] tracking-[0.16em] uppercase text-[#5C5852] mb-4">
            (DOSSIERS)
          </div>
          <ul className="space-y-2 text-[13px] text-[#5C5852]">
            <li>
              <button
                onClick={onOpenArchitecture}
                className="cursor-pointer hover:text-[#181818] transition-colors"
              >
                Architecture Thesis
              </button>
            </li>
            <li>
              <button
                onClick={onOpenInteriors}
                className="cursor-pointer hover:text-[#181818] transition-colors"
              >
                Interiors &amp; Finishes
              </button>
            </li>
            <li>
              <button
                onClick={onOpenSpecs}
                className="cursor-pointer hover:text-[#181818] transition-colors"
              >
                SIA Technical Schedule
              </button>
            </li>
          </ul>
        </div>

        {/* (WALKTHROUGH) */}
        <div className="flex flex-col justify-between items-start lg:items-end">
          <div>
            <div className="text-[10px] tracking-[0.16em] uppercase text-[#5C5852] mb-4 lg:text-right">
              (WALKTHROUGH)
            </div>
            <button
              onClick={() => onSelectWaypoint(WAYPOINTS[0])}
              className="cursor-pointer inline-flex items-center gap-2 px-4 py-2.5 border border-[#181818] text-[11px] tracking-[0.14em] uppercase font-medium hover:bg-[#181818] hover:text-[#F3EFEA] transition-colors"
            >
              <ArrowUp size={13} strokeWidth={1.5} />
              Return to 3D Villa
            </button>
          </div>
        </div>
      </div>

      <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-[11px] tracking-[0.1em] uppercase text-[#5C5852]">
        <span>© 2026 ATELIER FORM · RESIDENCE 04</span>
        <span>GENEVA · ZURICH · LUGANO · COPENHAGEN</span>
      </div>
    </footer>
  );
}
