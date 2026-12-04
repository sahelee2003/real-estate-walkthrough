"use client";

import React, { useState } from "react";
import { Minus, Plus } from "lucide-react";

const FAQS = [
  {
    num: "(01)",
    q: "How does the private walkthrough and inquiry process begin?",
    a: "Explore all seven rooms in the interactive 3D walkthrough above, then submit a request below. Our studio schedules a private architectural briefing and sends the complete CAD and finish schedule within 24 hours.",
  },
  {
    num: "(02)",
    q: "Are custom millwork, kitchen quartzite, and staging included?",
    a: "Yes. Built-in fluted walnut headboard paneling, solid white-oak cantilevered stair treads, study library shelving, and the monolithic Taj Mahal quartzite island are fully integrated.",
  },
  {
    num: "(03)",
    q: "Can exterior landscaping and interior fabric palettes be tailored?",
    a: "Woven Belgian linen upholstery shades, acoustic rugs, and courtyard botanical selections can be refined prior to completion while preserving the structural concrete and cedar envelope.",
  },
  {
    num: "(04)",
    q: "How does Residence 04 handle solar gain with full-height glazing?",
    a: "Triple-glazed low-iron glass meets Swiss SIA 380-1 energy standards and works alongside external 180mm cedar louvers and deep cantilevered concrete overhangs.",
  },
  {
    num: "(05)",
    q: "Can I jump directly to specific spaces inside the 3D scene?",
    a: "Yes. Click any space card, schedule row, or circular waypoint icon on the right-side rail to glide smoothly to that room's exact calibrated camera angle.",
  },
  {
    num: "(06)",
    q: "What structural and finish warranties accompany the property?",
    a: "Residence 04 carries full SIA 118 structural concrete compliance alongside a 25-year architectural structure and custom joinery workmanship guarantee.",
  },
];

export function FaqSection() {
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);

  return (
    <section className="container mx-auto px-6 py-24 md:py-32 border-b border-[#D8D1C7]">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        <div className="lg:col-span-4">
          <div className="text-[11px] tracking-[0.18em] uppercase text-[#5C5852] mb-3">(FAQ)</div>
          <h2 className="text-3xl md:text-5xl font-normal uppercase leading-[1.12] text-[#181818]">
            Question <span className="italic block text-[#2E2823]">&amp; Answer</span>
          </h2>
        </div>

        <div className="lg:col-span-8 divide-y divide-[#D8D1C7] border-t border-b border-[#D8D1C7]">
          {FAQS.map((faq, idx) => {
            const isOpen = openFaqIdx === idx;
            return (
              <div key={faq.num} className="py-5">
                <button
                  onClick={() => setOpenFaqIdx(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  className="w-full cursor-pointer flex items-center justify-between gap-6 text-left py-1"
                >
                  <div className="flex items-baseline gap-4">
                    <span className="text-[11px] text-[#5C5852] tabular-nums">{faq.num}</span>
                    <h3 className="text-xl md:text-2xl font-normal leading-[1.2] text-[#181818]">
                      {faq.q}
                    </h3>
                  </div>
                  <span className="shrink-0 w-8 h-8 border border-[#D8D1C7] flex items-center justify-center text-[#181818]">
                    {isOpen ? (
                      <Minus size={13} strokeWidth={1.5} />
                    ) : (
                      <Plus size={13} strokeWidth={1.5} />
                    )}
                  </span>
                </button>
                {isOpen && (
                  <p className="mt-3 pl-9 pr-10 text-[14px] leading-[1.7] text-[#5C5852]">
                    {faq.a}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
