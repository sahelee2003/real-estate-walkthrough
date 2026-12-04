"use client";

import React from "react";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";

const INSIGHTS = [
  {
    date: "NOV 2026",
    title: "Why We Specify Hand-Troweled Limestone Plaster (Instead of Flat Paint)",
    excerpt:
      "High-mineral plaster absorbs harsh glare and lets raking afternoon light reveal gentle, organic depth across long interior walls.",
    image: "/images/shell-concrete.jpg",
    actionLabel: "Read Architecture Brief",
  },
  {
    date: "OCT 2026",
    title: "Vertical Fluted Walnut & Hidden Warm Cove Lighting in Master Retreats",
    excerpt:
      "Tight straight-grain walnut slats paired with recessed ceiling reveals create acoustic softness and tactile warmth at dusk.",
    image: "/images/master-walnut.jpg",
    actionLabel: "Inspect Material Dossier",
  },
  {
    date: "SEP 2026",
    title: "Balancing Monolithic Concrete Mass with Alpine Cedar Brise-Soleil",
    excerpt:
      "How 180mm vertical solar fins cut summer heat gain while casting rhythmic shadow patterns across living and dining slabs.",
    image: "/images/exterior-courtyard.jpg",
    actionLabel: "View Spec Schedule",
  },
];

interface InsightsSectionProps {
  onOpenArchitecture: () => void;
  onOpenInteriors: () => void;
  onOpenSpecs: () => void;
}

export function InsightsSection({
  onOpenArchitecture,
  onOpenInteriors,
  onOpenSpecs,
}: InsightsSectionProps) {
  return (
    <section className="container mx-auto px-6 py-24 md:py-32 border-b border-[#D8D1C7]">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 pb-10 border-b border-[#D8D1C7]">
        <div>
          <div className="text-[11px] tracking-[0.18em] uppercase text-[#5C5852] mb-3">
            (ARCHITECTURAL NOTES)
          </div>
          <h2 className="text-3xl md:text-5xl font-normal uppercase leading-[1.12] tracking-[-0.015em] text-[#181818]">
            LATEST <span className="italic">INSIGHTS</span>
          </h2>
        </div>
        <button
          onClick={onOpenArchitecture}
          className="cursor-pointer self-start sm:self-auto px-4 py-2 border border-[#D8D1C7] hover:border-[#181818] text-[11px] tracking-[0.14em] uppercase font-medium transition-colors"
        >
          Read Full Thesis →
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
        {INSIGHTS.map((post, i) => (
          <article
            key={i}
            onClick={i === 0 ? onOpenArchitecture : i === 1 ? onOpenInteriors : onOpenSpecs}
            className="group cursor-pointer border border-[#D8D1C7] bg-[#EAE4DC]/30 hover:border-[#181818] transition-colors flex flex-col justify-between"
          >
            <div>
              <div className="relative w-full aspect-[16/10] border-b border-[#D8D1C7] overflow-hidden bg-[#EAE4DC]">
                <Image
                  src={post.image}
                  alt={post.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover"
                />
              </div>
              <div className="p-6">
                <div className="text-[10px] tracking-[0.16em] uppercase text-[#5C5852] mb-2.5 tabular-nums">
                  {post.date}
                </div>
                <h4 className="text-2xl font-normal leading-[1.18] text-[#181818] mb-3">
                  {post.title}
                </h4>
                <p className="text-[13px] leading-[1.68] text-[#5C5852]">{post.excerpt}</p>
              </div>
            </div>
            <div className="px-6 py-4 border-t border-[#D8D1C7] flex items-center justify-between text-[10px] tracking-[0.14em] uppercase font-medium text-[#181818]">
              <span>{post.actionLabel}</span>
              <ArrowUpRight size={13} strokeWidth={1.5} />
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
