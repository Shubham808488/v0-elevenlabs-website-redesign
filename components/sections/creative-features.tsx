"use client";

import {
  Mic,
  Music,
  Video,
  Wand2,
  Globe,
  AudioWaveform,
} from "lucide-react";
import { AudioOverviewPlayer } from "@/components/audio-overview-player";

const CREATIVE_AUDIO =
  "ElevenCreative offers six powerful tools. The AI Editor lets you produce, edit, and mix multi-speaker audio. Ultra-Realistic Speech generates lifelike voices in 32 languages. AI Music creates original scores. Sound Effects generates any sound from a text prompt. Voice Library gives access to thousands of community voices. And Image and Video tools add narration to visual content.";

const features = [
  {
    icon: Wand2,
    title: "AI Editor",
    description:
      "Produce, edit, and mix multi-speaker audio content with an intuitive timeline editor.",
    color: "bg-primary",
  },
  {
    icon: AudioWaveform,
    title: "Ultra-Realistic Speech",
    description:
      "Generate lifelike voices that capture nuance, emotion, and natural cadence in 32 languages.",
    color: "bg-accent",
  },
  {
    icon: Music,
    title: "AI Music",
    description:
      "Create original background music and scores tailored to your content's mood and pace.",
    color: "bg-chart-2",
  },
  {
    icon: Mic,
    title: "Sound Effects",
    description:
      "Generate any sound effect from a text prompt. Ambient, foley, or cinematic.",
    color: "bg-chart-5",
  },
  {
    icon: Globe,
    title: "Voice Library",
    description:
      "Access thousands of community voices or clone your own for a unique brand sound.",
    color: "bg-chart-4",
  },
  {
    icon: Video,
    title: "Image & Video",
    description:
      "Add narration to visual content with perfectly synced AI-generated speech.",
    color: "bg-primary",
  },
];

export function CreativeFeatures() {
  return (
    <section id="creative" className="py-24 px-6 bg-background">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col md:flex-row md:items-start justify-between gap-6">
          <div>
            <span className="inline-block bg-accent border-3 border-foreground px-4 py-1 text-sm font-bold uppercase tracking-widest text-foreground shadow-brutal-sm">
              ElevenCreative
            </span>
            <h2 className="mt-4 text-3xl md:text-5xl font-bold tracking-tight text-foreground uppercase">
              Create with AI audio
            </h2>
            <p className="mt-4 max-w-xl text-lg leading-relaxed text-foreground font-medium">
              Everything you need to produce professional-quality audio content
              powered by cutting-edge AI models.
            </p>
          </div>
          <AudioOverviewPlayer
            sectionId="creative"
            text={CREATIVE_AUDIO}
            label="Listen"
            className="hidden md:inline-flex shrink-0"
          />
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="brutal-card p-6"
            >
              <div className={`mb-4 inline-flex ${feature.color} border-3 border-foreground p-3 shadow-brutal-sm`}>
                <feature.icon className="size-6 text-foreground" />
              </div>
              <h3 className="text-xl font-bold text-foreground uppercase">
                {feature.title}
              </h3>
              <p className="mt-3 text-base leading-relaxed text-muted-foreground font-medium">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
