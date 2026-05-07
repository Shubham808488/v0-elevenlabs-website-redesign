"use client";

import { Volume2, Pause, Square, Loader2 } from "lucide-react";
import { WaveformVisualizer } from "@/components/waveform-visualizer";
import { useAudioOverview } from "@/hooks/use-audio-overview";
import { cn } from "@/lib/utils";

interface AudioOverviewPlayerProps {
  sectionId: string;
  text: string;
  label?: string;
  className?: string;
  voiceId?: string;
}

export function AudioOverviewPlayer({
  sectionId,
  text,
  label = "Listen",
  className,
  voiceId,
}: AudioOverviewPlayerProps) {
  const { play, pause, stop, state, progress, analyserData } =
    useAudioOverview(sectionId, text, voiceId);

  if (state === "idle") {
    return (
      <button
        onClick={play}
        className={cn(
          "brutal-btn bg-card px-4 py-2 flex items-center gap-2 text-sm",
          className
        )}
      >
        <Volume2 className="size-4" />
        <span>{label}</span>
      </button>
    );
  }

  if (state === "loading") {
    return (
      <div
        className={cn(
          "border-3 border-foreground bg-card px-4 py-2 inline-flex items-center gap-2 shadow-brutal-sm",
          className
        )}
      >
        <Loader2 className="size-4 animate-spin text-primary" />
        <span className="text-xs font-bold text-foreground uppercase">Generating...</span>
      </div>
    );
  }

  return (
    <div
      className={cn(
        "border-3 border-foreground bg-card px-4 py-2 inline-flex items-center gap-3 shadow-brutal-sm",
        className
      )}
    >
      <button
        onClick={state === "playing" ? pause : play}
        className="size-8 flex items-center justify-center bg-primary border-2 border-foreground hover:bg-accent transition-colors"
      >
        {state === "playing" ? (
          <Pause className="size-4 text-foreground" />
        ) : (
          <Volume2 className="size-4 text-foreground" />
        )}
      </button>

      <WaveformVisualizer
        data={analyserData}
        barCount={12}
        className="h-5"
        active={state === "playing"}
      />

      <div className="relative h-2 w-16 bg-muted border-2 border-foreground overflow-hidden">
        <div
          className="absolute inset-y-0 left-0 bg-primary transition-all duration-150"
          style={{ width: `${progress}%` }}
        />
      </div>

      <button
        onClick={stop}
        className="size-8 flex items-center justify-center bg-muted border-2 border-foreground hover:bg-chart-5 transition-colors"
      >
        <Square className="size-3 text-foreground" />
      </button>
    </div>
  );
}
