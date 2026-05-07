"use client";

import { cn } from "@/lib/utils";

interface WaveformVisualizerProps {
  data: Uint8Array;
  barCount?: number;
  className?: string;
  barClassName?: string;
  active?: boolean;
}

export function WaveformVisualizer({
  data,
  barCount = 16,
  className,
  barClassName,
  active = true,
}: WaveformVisualizerProps) {
  const bars = Array.from({ length: barCount }, (_, i) => {
    const dataIndex = Math.floor((i / barCount) * data.length);
    const value = active ? data[dataIndex] / 255 : 0;
    const height = Math.max(0.15, value);
    return height;
  });

  return (
    <div className={cn("flex items-center gap-[2px]", className)}>
      {bars.map((height, i) => (
        <div
          key={i}
          className={cn(
            "w-[3px] bg-primary transition-all duration-75",
            barClassName
          )}
          style={{
            height: `${height * 100}%`,
            opacity: active ? 0.6 + height * 0.4 : 0.3,
          }}
        />
      ))}
    </div>
  );
}
