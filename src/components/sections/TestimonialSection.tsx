"use client";

import React, { useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";

const TESTIMONIALS = [
  {
    quote:
      "They didn't just design rooms — they reorganized the way daylight moves through the entire day. Mornings are calmer, evenings feel grounded in concrete and warm timber.",
    author: "Claire & Lukas Meier",
    role: "Private Collectors · Zurich",
  },
  {
    quote:
      "Walking through the double-height living pavilion into the basalt courtyard feels effortless. Every drawer, every shadow reveal, every sightline makes architectural sense.",
    author: "Henrik Lindqvist",
    role: "Residential Patron · Copenhagen",
  },
  {
    quote:
      "Nothing feels excessive, nothing is wasted. The transition from the sunlit cedar louvers to the quiet walnut master suite anticipates how a home should actually be lived in.",
    author: "Sofia Conti",
    role: "Patron · Lugano",
  },
];

export function TestimonialSection() {
  const [activeTestimonialIdx, setActiveTestimonialIdx] = useState(0);
  const activeTestimonial = TESTIMONIALS[activeTestimonialIdx];

  return (
    <section className="container mx-auto px-6 py-24 md:py-32 border-b border-[#D8D1C7]">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 pb-10 border-b border-[#D8D1C7]">
        <div>
          <div className="text-[11px] tracking-[0.18em] uppercase text-[#5C5852] mb-3">
            (TESTIMONIAL)
          </div>
          <h2 className="text-3xl md:text-5xl font-normal leading-[1.12] text-[#181818]">
            What our clients <span className="italic">are saying</span>
          </h2>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() =>
              setActiveTestimonialIdx((i) => (i - 1 + TESTIMONIALS.length) % TESTIMONIALS.length)
            }
            aria-label="Previous testimonial"
            className="cursor-pointer w-10 h-10 border border-[#D8D1C7] hover:border-[#181818] flex items-center justify-center text-[#181818] transition-colors"
          >
            <ArrowLeft size={15} strokeWidth={1.5} />
          </button>
          <button
            onClick={() => setActiveTestimonialIdx((i) => (i + 1) % TESTIMONIALS.length)}
            aria-label="Next testimonial"
            className="cursor-pointer w-10 h-10 border border-[#D8D1C7] hover:border-[#181818] flex items-center justify-center text-[#181818] transition-colors"
          >
            <ArrowRight size={15} strokeWidth={1.5} />
          </button>
        </div>
      </div>

      <div className="pt-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
        <div className="lg:col-span-9">
          <blockquote className="font-serif text-[clamp(1.6rem,3.2vw,2.75rem)] leading-[1.22] font-normal text-[#181818]">
            &ldquo;{activeTestimonial.quote}&rdquo;
          </blockquote>
        </div>
        <div className="lg:col-span-3 lg:text-right border-t lg:border-t-0 pt-4 lg:pt-0 border-[#D8D1C7]">
          <div className="font-serif text-xl font-normal text-[#181818]">
            {activeTestimonial.author}
          </div>
          <div className="text-[12px] text-[#5C5852] mt-1">{activeTestimonial.role}</div>
        </div>
      </div>
    </section>
  );
}
