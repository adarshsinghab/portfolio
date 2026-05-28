"use client";

import GlassCard from "./GlassCard";
import { ReactNode } from "react";

export default function GlassInfoCard({
  title,
  value,
  description,
  delay = 0,
}: {
  title: string;
  value: ReactNode;
  description?: string;
  delay?: number;
}) {
  return (
    <GlassCard className="p-8 flex flex-col justify-center min-h-[220px]" delay={delay}>
      <p className="uppercase tracking-[0.4em] text-white/40 text-[11px] mb-4">
        {title}
      </p>
      <h3 className="text-4xl font-bold text-white mb-2 tracking-tight">
        {value}
      </h3>
      {description && (
        <p className="text-white/50 text-sm leading-relaxed max-w-[80%]">
          {description}
        </p>
      )}
    </GlassCard>
  );
}