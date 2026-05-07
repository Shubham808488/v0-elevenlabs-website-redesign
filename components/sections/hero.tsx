"use client";

import { Button } from "@/components/ui/button";
import { ArrowRight, Sparkles } from "lucide-react";
import { AudioOverviewPlayer } from "@/components/audio-overview-player";

const HERO_AUDIO_TEXT =
  "Welcome to ElevenLabs, the most advanced AI audio platform. We bring content to life with ultra-realistic text-to-speech, voice cloning, and conversational AI agents. Trusted by creators, developers, and enterprises worldwide.";

export function Hero() {
  return (
    <section
      id="hero"
      className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-6 pt-24 pb-16"
    >
      {/* Geometric background elements */}
      <div className="absolute inset-0 pattern-dots opacity-30 pointer-events-none" />
      
      {/* Decorative shapes */}
      <div className="absolute top-32 left-10 w-20 h-20 bg-chart-2 border-3 border-foreground rotate-12 hidden lg:block" />
      <div className="absolute top-48 right-16 w-16 h-16 bg-accent border-3 border-foreground -rotate-6 hidden lg:block" />
      <div className="absolute bottom-32 left-20 w-12 h-12 bg-primary border-3 border-foreground rotate-45 hidden lg:block" />
      <div className="absolute bottom-48 right-24 w-24 h-24 bg-chart-5 border-3 border-foreground rounded-full hidden lg:block" />

      <div className="relative z-10 mx-auto flex max-w-5xl flex-col items-center text-center">
        {/* Badge */}
        <div className="brutal-card-yellow mb-8 inline-flex items-center gap-2 px-5 py-2">
          <Sparkles className="size-4 text-foreground" />
          <span className="text-sm font-bold uppercase tracking-wide text-foreground">
            Introducing Eleven v3 Model
          </span>
        </div>

        {/* Main heading */}
        <h1 className="text-5xl font-bold leading-tight tracking-tight text-foreground md:text-7xl lg:text-8xl uppercase">
          Bringing
          <br />
          <span className="inline-block bg-primary px-4 py-1 border-3 border-foreground shadow-brutal mt-2">
            Content
          </span>
          <br />
          <span className="inline-block bg-accent px-4 py-1 border-3 border-foreground shadow-brutal mt-2">
            To Life
          </span>
        </h1>

        <p className="mt-10 max-w-2xl text-xl leading-relaxed text-foreground md:text-2xl font-medium">
          The most advanced AI audio platform. Create natural-sounding speech,
          clone voices, build conversational agents, and generate music.
        </p>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <button className="brutal-btn bg-primary px-8 py-4 text-lg flex items-center gap-2">
            Get Started Free
            <ArrowRight className="size-5" />
          </button>
          <button className="brutal-btn bg-card px-8 py-4 text-lg">
            Contact Sales
          </button>
        </div>

        <div className="mt-10">
          <AudioOverviewPlayer
            sectionId="hero"
            text={HERO_AUDIO_TEXT}
            label="Listen to overview"
          />
        </div>
      </div>
    </section>
  );
}
