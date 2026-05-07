"use client";

import { ArrowRight, Sparkles, Bot } from "lucide-react";
import { AudioOverviewPlayer } from "@/components/audio-overview-player";

const PLATFORMS_AUDIO =
  "ElevenLabs offers two main platforms. ElevenCreative is the ultimate toolkit for content creation, featuring AI-powered dubbing, voice design, and sound effects. ElevenAgents is a conversational AI platform for building voice-first AI agents that can handle customer interactions across any channel.";

const platforms = [
  {
    icon: Sparkles,
    title: "ElevenCreative",
    description:
      "The ultimate toolkit for content creation. AI-powered dubbing, voice design, text-to-speech, sound effects, and music generation.",
    features: ["AI Editor", "Voice Design", "Dubbing Studio", "Sound Effects"],
    bgColor: "bg-accent",
  },
  {
    icon: Bot,
    title: "ElevenAgents",
    description:
      "Build and deploy conversational AI agents. Omnichannel support, analytics, and enterprise-grade security built in.",
    features: ["Voice Agents", "Analytics", "Guardrails", "Workflows"],
    bgColor: "bg-chart-5",
  },
];

export function Platforms() {
  return (
    <section id="products" className="py-24 px-6 bg-muted">
      <div className="mx-auto max-w-7xl">
        <div className="mb-16 flex flex-col md:flex-row md:items-start justify-between gap-8">
          <div className="flex-1">
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-foreground uppercase">
              Two platforms,
              <br />
              <span className="inline-block bg-chart-2 px-3 border-3 border-foreground shadow-brutal-sm mt-2">
                Infinite possibilities
              </span>
            </h2>
            <p className="mt-6 max-w-xl text-lg text-foreground leading-relaxed font-medium">
              Whether you&apos;re creating content or building AI-powered experiences,
              we have the platform for you.
            </p>
          </div>
          <AudioOverviewPlayer
            sectionId="platforms"
            text={PLATFORMS_AUDIO}
            label="Listen"
            className="hidden md:inline-flex shrink-0"
          />
        </div>

        <div className="grid gap-8 md:grid-cols-2">
          {platforms.map((platform) => (
            <div
              key={platform.title}
              className={`brutal-card ${platform.bgColor} p-8 md:p-10`}
            >
              <div className="mb-6 inline-flex bg-card border-3 border-foreground p-3 shadow-brutal-sm">
                <platform.icon className="size-8 text-foreground" />
              </div>

              <h3 className="text-3xl font-bold text-foreground uppercase">
                {platform.title}
              </h3>
              <p className="mt-4 text-lg leading-relaxed text-foreground font-medium">
                {platform.description}
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                {platform.features.map((feature) => (
                  <span
                    key={feature}
                    className="bg-card border-3 border-foreground px-4 py-2 text-sm font-bold text-foreground uppercase"
                  >
                    {feature}
                  </span>
                ))}
              </div>

              <button className="mt-10 inline-flex items-center gap-2 text-lg font-bold text-foreground uppercase tracking-wide hover:underline underline-offset-4">
                Learn more
                <ArrowRight className="size-5" />
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
