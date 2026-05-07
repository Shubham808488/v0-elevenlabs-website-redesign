"use client";

import { AudioOverviewPlayer } from "@/components/audio-overview-player";

const RESEARCH_AUDIO =
  "ElevenLabs has consistently pushed the boundaries of AI audio. Starting with our foundational speech synthesis model in early 2023, we've released Multilingual v1 and v2, the Turbo models for real-time applications, professional voice cloning, speech-to-text capabilities, and our latest flagship model, Eleven v3, which achieves unprecedented naturalness and expressiveness.";

const milestones = [
  {
    date: "Jan 2023",
    title: "ElevenLabs Founded",
    description: "Launch of first speech synthesis model with industry-leading quality.",
    color: "bg-primary",
  },
  {
    date: "Jun 2023",
    title: "Multilingual v1",
    description: "Support for 8 languages with natural prosody and emotion.",
    color: "bg-accent",
  },
  {
    date: "Nov 2023",
    title: "Multilingual v2",
    description: "Expanded to 29 languages with dramatic quality improvements.",
    color: "bg-chart-2",
  },
  {
    date: "Mar 2024",
    title: "Turbo v2",
    description: "Sub-300ms latency for real-time conversational applications.",
    color: "bg-chart-5",
  },
  {
    date: "Jun 2024",
    title: "Voice Cloning Pro",
    description: "Professional voice cloning from just 30 minutes of audio.",
    color: "bg-chart-4",
  },
  {
    date: "Sep 2024",
    title: "Speech-to-Text",
    description: "Industry-leading ASR model with 99.2% accuracy across 32 languages.",
    color: "bg-primary",
  },
  {
    date: "Jan 2025",
    title: "Turbo v2.5",
    description: "150ms latency with improved emotional range and stability.",
    color: "bg-accent",
  },
  {
    date: "May 2025",
    title: "Eleven v3",
    description: "Flagship model with unprecedented naturalness and creative control.",
    color: "bg-chart-2",
  },
];

export function ResearchTimeline() {
  return (
    <section id="research" className="py-24 px-6 bg-muted">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col md:flex-row md:items-start justify-between gap-6">
          <div>
            <span className="inline-block bg-accent border-3 border-foreground px-4 py-1 text-sm font-bold uppercase tracking-widest text-foreground shadow-brutal-sm">
              Research
            </span>
            <h2 className="mt-4 text-3xl md:text-5xl font-bold tracking-tight text-foreground uppercase">
              Pushing the frontier
            </h2>
            <p className="mt-4 max-w-xl text-lg leading-relaxed text-foreground font-medium">
              A timeline of breakthroughs in AI audio research and model releases.
            </p>
          </div>
          <AudioOverviewPlayer
            sectionId="research"
            text={RESEARCH_AUDIO}
            label="Listen"
            className="hidden md:inline-flex shrink-0"
          />
        </div>

        {/* Desktop: horizontal scroll */}
        <div className="mt-12 overflow-x-auto pb-4 hidden md:block">
          <div className="flex gap-4 min-w-max">
            {milestones.map((milestone, i) => (
              <div key={milestone.title} className="w-56 shrink-0">
                <div className="flex items-center gap-2 mb-4">
                  <div className={`size-5 ${milestone.color} border-3 border-foreground`} />
                  {i < milestones.length - 1 && (
                    <div className="h-1 flex-1 bg-foreground" />
                  )}
                </div>
                <div className="brutal-card p-5">
                  <p className="text-xs font-bold text-primary uppercase">
                    {milestone.date}
                  </p>
                  <h4 className="mt-2 text-sm font-bold text-foreground uppercase">
                    {milestone.title}
                  </h4>
                  <p className="mt-2 text-xs leading-relaxed text-muted-foreground font-medium">
                    {milestone.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Mobile: vertical */}
        <div className="mt-12 space-y-4 md:hidden">
          {milestones.map((milestone) => (
            <div key={milestone.title} className="flex gap-4">
              <div className="flex flex-col items-center">
                <div className={`size-5 ${milestone.color} border-3 border-foreground shrink-0`} />
                <div className="w-1 flex-1 bg-foreground" />
              </div>
              <div className="brutal-card p-5 flex-1 mb-2">
                <p className="text-xs font-bold text-primary uppercase">
                  {milestone.date}
                </p>
                <h4 className="mt-2 text-sm font-bold text-foreground uppercase">
                  {milestone.title}
                </h4>
                <p className="mt-2 text-xs leading-relaxed text-muted-foreground font-medium">
                  {milestone.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
