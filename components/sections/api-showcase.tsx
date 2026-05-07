"use client";

import { useState } from "react";
import { Play, Pause, Loader2, Code2, Zap, Globe, Music } from "lucide-react";
import { Button } from "@/components/ui/button";
import { AudioOverviewPlayer } from "@/components/audio-overview-player";
import { WaveformVisualizer } from "@/components/waveform-visualizer";
import { useAudioOverview } from "@/hooks/use-audio-overview";

const API_AUDIO =
  "The ElevenLabs API gives developers access to the world's most advanced text-to-speech, speech-to-text, and audio generation models. With support for 32 languages, sub-300 millisecond latency, and simple SDK integration, you can add lifelike voice to any application in minutes.";

const codeSnippet = `import { ElevenLabsClient } from "elevenlabs";

const client = new ElevenLabsClient({
  apiKey: "your_api_key"
});

const audio = await client.textToSpeech.convert(
  "JBFqnCBsd6RMkjVDRZzb",
  {
    text: "Hello from ElevenLabs!",
    model_id: "eleven_multilingual_v2",
  }
);`;

const models = [
  {
    name: "Turbo v2.5",
    description: "Lowest latency for real-time apps",
    latency: "~150ms",
    languages: "32",
    icon: Zap,
    color: "bg-chart-2",
  },
  {
    name: "Multilingual v2",
    description: "Highest quality across 32 languages",
    latency: "~300ms",
    languages: "32",
    icon: Globe,
    color: "bg-accent",
  },
  {
    name: "Music v1",
    description: "Generate original music and scores",
    latency: "~2s",
    languages: "N/A",
    icon: Music,
    color: "bg-chart-5",
  },
];

const voices = [
  { id: "JBFqnCBsd6RMkjVDRZzb", name: "George" },
  { id: "EXAVITQu4vr4xnSDxMaL", name: "Sarah" },
  { id: "onwK4e9ZLuTAKqWW03F9", name: "Daniel" },
  { id: "XB0fDUnXU5powFXDhCwa", name: "Charlotte" },
];

function LiveTTSDemo() {
  const [text, setText] = useState(
    "Welcome to ElevenLabs. This is a live demonstration of our text-to-speech API."
  );
  const [selectedVoice, setSelectedVoice] = useState(voices[0].id);
  const { play, pause, stop, state, progress, analyserData } = useAudioOverview(
    `live-demo-${selectedVoice}`,
    text,
    selectedVoice
  );

  const handleGenerate = () => {
    if (state === "playing") {
      pause();
    } else if (state === "paused") {
      play();
    } else {
      stop();
      play();
    }
  };

  return (
    <div className="brutal-card bg-chart-2 p-6">
      <div className="mb-4 flex items-center gap-3">
        <div className="size-4 bg-accent border-2 border-foreground animate-bounce-subtle" />
        <span className="text-sm font-bold text-foreground uppercase">
          Live TTS Demo
        </span>
        <span className="ml-auto text-xs font-bold text-foreground uppercase">
          Try it yourself
        </span>
      </div>

      <div className="space-y-5">
        <div>
          <label
            htmlFor="tts-text"
            className="mb-2 block text-xs font-bold uppercase text-foreground"
          >
            Text to speak
          </label>
          <textarea
            id="tts-text"
            value={text}
            onChange={(e) => setText(e.target.value)}
            rows={3}
            className="w-full resize-none border-3 border-foreground bg-card px-4 py-3 text-sm text-foreground font-medium placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
            placeholder="Type something to hear it spoken..."
          />
        </div>

        <div>
          <label className="mb-2 block text-xs font-bold uppercase text-foreground">
            Voice
          </label>
          <div className="flex flex-wrap gap-2">
            {voices.map((voice) => (
              <button
                key={voice.id}
                onClick={() => setSelectedVoice(voice.id)}
                className={`border-3 border-foreground px-4 py-2 text-xs font-bold uppercase transition-all ${
                  selectedVoice === voice.id
                    ? "bg-primary shadow-brutal-sm"
                    : "bg-card hover:bg-muted"
                }`}
              >
                {voice.name}
              </button>
            ))}
          </div>
        </div>

        {(state === "playing" || state === "paused") && (
          <div className="flex items-center gap-4 bg-card border-3 border-foreground px-4 py-3">
            <WaveformVisualizer
              data={analyserData}
              barCount={24}
              className="h-8 flex-1"
              active={state === "playing"}
            />
            <div className="relative h-3 w-24 bg-muted border-2 border-foreground overflow-hidden">
              <div
                className="absolute inset-y-0 left-0 bg-primary"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>
        )}

        <button
          onClick={handleGenerate}
          disabled={!text.trim() || state === "loading"}
          className="brutal-btn w-full bg-primary py-4 text-base disabled:opacity-50 flex items-center justify-center gap-2"
        >
          {state === "loading" ? (
            <>
              <Loader2 className="size-5 animate-spin" />
              Generating...
            </>
          ) : state === "playing" ? (
            <>
              <Pause className="size-5" />
              Pause
            </>
          ) : state === "paused" ? (
            <>
              <Play className="size-5" />
              Resume
            </>
          ) : (
            <>
              <Play className="size-5" />
              Generate Speech
            </>
          )}
        </button>
      </div>
    </div>
  );
}

export function ApiShowcase() {
  return (
    <section id="api" className="py-24 px-6 bg-background">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col md:flex-row md:items-start justify-between gap-6">
          <div>
            <span className="inline-block bg-primary border-3 border-foreground px-4 py-1 text-sm font-bold uppercase tracking-widest text-foreground shadow-brutal-sm">
              Developer API
            </span>
            <h2 className="mt-4 text-3xl md:text-5xl font-bold tracking-tight text-foreground uppercase">
              Build with the best voice AI
            </h2>
            <p className="mt-4 max-w-xl text-lg leading-relaxed text-foreground font-medium">
              Simple APIs and SDKs for text-to-speech, speech-to-text, voice
              cloning, and audio generation. Get started in minutes.
            </p>
          </div>
          <AudioOverviewPlayer
            sectionId="api"
            text={API_AUDIO}
            label="Listen"
            className="hidden md:inline-flex shrink-0"
          />
        </div>

        <div className="mt-12 grid gap-8 lg:grid-cols-2">
          {/* Code Snippet */}
          <div className="brutal-card bg-foreground overflow-hidden">
            <div className="flex items-center gap-3 border-b-3 border-card px-4 py-3 bg-foreground">
              <Code2 className="size-5 text-chart-2" />
              <span className="text-sm font-bold text-card uppercase">
                Quick Start
              </span>
              <span className="ml-auto text-xs font-bold text-muted-foreground uppercase">
                TypeScript
              </span>
            </div>
            <pre className="overflow-x-auto p-5 text-sm leading-relaxed">
              <code className="text-card">
                {codeSnippet.split("\n").map((line, i) => (
                  <div key={i} className="flex">
                    <span className="mr-4 select-none text-muted-foreground w-5 text-right font-mono">
                      {i + 1}
                    </span>
                    <span
                      dangerouslySetInnerHTML={{
                        __html: highlightSyntax(line),
                      }}
                    />
                  </div>
                ))}
              </code>
            </pre>
          </div>

          {/* Live Demo */}
          <LiveTTSDemo />
        </div>

        {/* Model Cards */}
        <div className="mt-10 grid gap-6 sm:grid-cols-3">
          {models.map((model) => (
            <div
              key={model.name}
              className="brutal-card p-6"
            >
              <div className="flex items-center gap-4">
                <div className={`inline-flex ${model.color} border-3 border-foreground p-3 shadow-brutal-sm`}>
                  <model.icon className="size-5 text-foreground" />
                </div>
                <div>
                  <h4 className="text-base font-bold text-foreground uppercase">
                    {model.name}
                  </h4>
                  <p className="text-xs text-muted-foreground font-medium">
                    {model.description}
                  </p>
                </div>
              </div>
              <div className="mt-5 flex gap-6">
                <div>
                  <p className="text-xs font-bold text-muted-foreground uppercase">Latency</p>
                  <p className="text-lg font-bold text-primary">
                    {model.latency}
                  </p>
                </div>
                <div>
                  <p className="text-xs font-bold text-muted-foreground uppercase">Languages</p>
                  <p className="text-lg font-bold text-foreground">
                    {model.languages}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function highlightSyntax(line: string): string {
  return line
    .replace(
      /(".*?")/g,
      '<span style="color: #4ECDC4">$1</span>'
    )
    .replace(
      /\b(import|from|const|await|new)\b/g,
      '<span style="color: #FFE66D">$1</span>'
    )
    .replace(
      /(\/\/.*)/g,
      '<span style="color: #666666">$1</span>'
    );
}
