"use client";

import React, { useState } from "react";
import { useLenis } from "lenis/react";

export function InquirySection() {
  const lenis = useLenis();
  const [formState, setFormState] = useState({
    name: "",
    email: "",
    inquiryType: "On-Site Private Tour — Lugano",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const scrollToInquiry = () => {
    if (lenis) {
      lenis.scrollTo("#inquire", {
        duration: 1.25,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      });
      return;
    }
    const el = document.querySelector("#inquire");
    el?.scrollIntoView({ behavior: "smooth" });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formState.name.trim() || !formState.email.trim()) return;
    setSubmitted(true);
  };

  return (
    <section
      id="inquire"
      className="container mx-auto px-6 py-24 md:py-32 border-b border-[#D8D1C7]"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 items-start">
        <div className="lg:col-span-5">
          <div className="text-[11px] tracking-[0.18em] uppercase text-[#5C5852] mb-3">
            (START A CONVERSATION)
          </div>
          <h2 className="text-3xl md:text-5xl font-normal leading-[1.12] tracking-[-0.015em] text-[#181818] mb-5">
            Your next chapter starts <span className="italic">with a wall.</span>
          </h2>
          <p className="text-[14px] leading-[1.7] text-[#5C5852] mb-8">
            Tell us about your visit or acquisition timeline. Our Lugano principals will arrange a
            private tour and prepare the complete Residence 04 specification dossier within five
            days.
          </p>
          <button
            onClick={scrollToInquiry}
            className="cursor-pointer px-5 py-3 border border-[#181818] bg-[#EAE4DC]/60 text-[#181818] text-[10px] tracking-[0.16em] uppercase font-medium"
          >
            ATELIER FORM · CH-6900 LUGANO
          </button>
        </div>

        <div className="lg:col-span-7">
          {submitted ? (
            <div className="border border-[#181818] bg-[#EAE4DC]/60 p-8 md:p-10">
              <div className="text-[10px] tracking-[0.16em] uppercase text-[#5C5852] mb-2">
                DOSSIER REQUEST REGISTERED
              </div>
              <h3 className="text-2xl md:text-3xl font-normal leading-[1.15] mb-3">
                Thank you, {formState.name}.
              </h3>
              <p className="text-[14px] text-[#5C5852] leading-[1.68] mb-6">
                Our advisory studio has logged your request for{" "}
                <span className="text-[#181818] font-medium">{formState.inquiryType}</span> and will
                follow up via <span className="text-[#181818] font-medium">{formState.email}</span>.
              </p>
              <button
                onClick={() => {
                  setSubmitted(false);
                  setFormState({
                    name: "",
                    email: "",
                    inquiryType: "On-Site Private Tour — Lugano",
                    message: "",
                  });
                }}
                className="cursor-pointer px-4 py-2 border border-[#181818] text-[10px] tracking-[0.14em] uppercase font-medium hover:bg-[#181818] hover:text-[#F3EFEA] transition-colors"
              >
                Submit Another Request
              </button>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              className="border border-[#D8D1C7] bg-[#F3EFEA] p-7 md:p-9 space-y-5"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-[10px] tracking-[0.14em] uppercase text-[#5C5852] mb-2">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={formState.name}
                    onChange={(e) => setFormState((s) => ({ ...s, name: e.target.value }))}
                    placeholder="Elena Vance"
                    className="w-full px-3.5 py-2.5 bg-[#EAE4DC]/40 border border-[#D8D1C7] focus:border-[#181818] focus:outline-none rounded-none text-[13px] text-[#181818]"
                  />
                </div>
                <div>
                  <label className="block text-[10px] tracking-[0.14em] uppercase text-[#5C5852] mb-2">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    required
                    value={formState.email}
                    onChange={(e) => setFormState((s) => ({ ...s, email: e.target.value }))}
                    placeholder="elena@studio.ch"
                    className="w-full px-3.5 py-2.5 bg-[#EAE4DC]/40 border border-[#D8D1C7] focus:border-[#181818] focus:outline-none rounded-none text-[13px] text-[#181818]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[10px] tracking-[0.14em] uppercase text-[#5C5852] mb-2">
                  Viewing / Dossier Preference
                </label>
                <select
                  value={formState.inquiryType}
                  onChange={(e) => setFormState((s) => ({ ...s, inquiryType: e.target.value }))}
                  className="w-full px-3.5 py-2.5 bg-[#EAE4DC]/40 border border-[#D8D1C7] focus:border-[#181818] focus:outline-none rounded-none text-[13px] text-[#181818]"
                >
                  <option value="On-Site Private Tour — Lugano">
                    On-Site Private Tour — Lugano
                  </option>
                  <option value="Architectural Dossier & Floorplans PDF">
                    Architectural Dossier &amp; Floorplans PDF
                  </option>
                  <option value="Private Consultation with Lead Architect">
                    Private Consultation with Lead Architect
                  </option>
                </select>
              </div>

              <div>
                <label className="block text-[10px] tracking-[0.14em] uppercase text-[#5C5852] mb-2">
                  Notes or Preferred Dates
                </label>
                <textarea
                  rows={3}
                  value={formState.message}
                  onChange={(e) => setFormState((s) => ({ ...s, message: e.target.value }))}
                  placeholder="Share your preferred dates or technical questions..."
                  className="w-full px-3.5 py-2.5 bg-[#EAE4DC]/40 border border-[#D8D1C7] focus:border-[#181818] focus:outline-none rounded-none text-[13px] text-[#181818] resize-none"
                />
              </div>

              <button
                type="submit"
                className="cursor-pointer w-full sm:w-auto px-7 py-3.5 bg-[#181818] hover:bg-[#2E2823] text-[#F3EFEA] rounded-none text-[11px] tracking-[0.16em] uppercase font-medium transition-colors"
              >
                Start a Conversation →
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
