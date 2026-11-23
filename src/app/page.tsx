"use client";

import dynamic from "next/dynamic";

const ArchitecturalStage = dynamic(
  () => import("@/components/three/ArchitecturalStage"),
  {
    ssr: false,
    loading: () => (
      <div className="w-full h-screen bg-[#F3EFEA] flex flex-col items-center justify-center text-[#181818] select-none">
        <div className="text-[14px] font-medium tracking-[0.14em] uppercase mb-2">
          ATELIER FORM
        </div>
        <div className="text-[11px] tracking-[0.08em] uppercase text-[#5C5852]">
          LOADING 3D ARCHITECTURAL RESIDENCE 04...
        </div>
        <div className="w-24 h-[1px] bg-[#D8D1C7] mt-4 overflow-hidden relative">
          <div className="absolute inset-0 bg-[#181818] animate-pulse" />
        </div>
      </div>
    ),
  }
);

export default function Home() {
  return (
    <main className="w-full min-h-screen bg-[#F3EFEA]">
      <ArchitecturalStage />
    </main>
  );
}
