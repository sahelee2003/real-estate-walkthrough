"use client";

import dynamic from "next/dynamic";

const ArchitecturalStage = dynamic(
  () => import("@/components/three/ArchitecturalStage"),
  {
    ssr: false,
    loading: () => <div className="w-full h-screen bg-[#F3EFEA]" />,
  }
);

export default function Home() {
  return (
    <main className="w-full min-h-screen bg-[#F3EFEA]">
      <ArchitecturalStage />
    </main>
  );
}
