"use client";

import { HarrumIconLoader } from "@/components";

export default function Loading() {
  return (
    <div className="fixed inset-0 z-9998 bg-slate-950">
      <HarrumIconLoader />
    </div>
  );
}
