"use client";

import { createContext, useContext, useState, useCallback, useRef, useEffect } from "react";
import { Volume2, Pause, X, Loader2 } from "lucide-react";
import { WaveformVisualizer } from "@/components/waveform-visualizer";

type PlayerState = "idle" | "loading" | "playing" | "paused";

interface GlobalAudioContextType {
  playSection: (sectionId: string, label: string, text: string, voiceId?: string) => void;
  stopAll: () => void;
  currentSection: string | null;
  state: PlayerState;
}

const GlobalAudioContext = createContext<GlobalAudioContextType>({
  playSection: () => {},
  stopAll: () => {},
  currentSection: null,
  state: "idle",
});

export function useGlobalAudio() {
  return useContext(GlobalAudioContext);
}

const audioCache = new Map<string, string>();

export function GlobalAudioProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<PlayerState>("idle");
  const [currentSection, setCurrentSection] = useState<string | null>(null);
  const [currentLabel, setCurrentLabel] = useState("");
  const [progress, setProgress] = useState(0);
  const [analyserData, setAnalyserData] = useState<Uint8Array>(new Uint8Array(32));
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const audioContextRef = useRef<AudioContext | null>(null);
  const analyserRef = useRef<AnalyserNode | null>(null);
  const sourceRef = useRef<MediaElementAudioSourceNode | null>(null);
  const animFrameRef = useRef<number>(0);

  const updateAnalyser = useCallback(() => {
    if (analyserRef.current) {
      const data = new Uint8Array(analyserRef.current.frequencyBinCount);
      analyserRef.current.getByteFrequencyData(data);
      setAnalyserData(data.slice(0, 32));
    }
    animFrameRef.current = requestAnimationFrame(updateAnalyser);
  }, []);

  const stopAll = useCallback(() => {
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
    }
    cancelAnimationFrame(animFrameRef.current);
    setState("idle");
    setCurrentSection(null);
    setProgress(0);
    setAnalyserData(new Uint8Array(32));
  }, []);

  const playSection = useCallback(
    async (sectionId: string, label: string, text: string, voiceId?: string) => {
      if (currentSection === sectionId && state === "playing") {
        if (audioRef.current) audioRef.current.pause();
        setState("paused");
        cancelAnimationFrame(animFrameRef.current);
        return;
      }

      if (currentSection === sectionId && state === "paused" && audioRef.current) {
        audioRef.current.play();
        setState("playing");
        animFrameRef.current = requestAnimationFrame(updateAnalyser);
        return;
      }

      stopAll();
      setCurrentSection(sectionId);
      setCurrentLabel(label);
      setState("loading");

      try {
        const cacheKey = voiceId ? `${sectionId}-${voiceId}` : sectionId;
        let audioUrl = audioCache.get(cacheKey);
        if (!audioUrl) {
          const response = await fetch("/api/tts", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ text, voiceId }),
          });
          if (!response.ok) throw new Error("TTS failed");
          const blob = await response.blob();
          audioUrl = URL.createObjectURL(blob);
          audioCache.set(cacheKey, audioUrl);
        }

        const audio = new Audio(audioUrl);
        audio.crossOrigin = "anonymous";
        audioRef.current = audio;

        audio.addEventListener("timeupdate", () => {
          if (audio.duration) setProgress((audio.currentTime / audio.duration) * 100);
        });
        audio.addEventListener("ended", () => {
          setState("idle");
          setCurrentSection(null);
          setProgress(0);
          cancelAnimationFrame(animFrameRef.current);
          setAnalyserData(new Uint8Array(32));
        });

        if (!audioContextRef.current) audioContextRef.current = new AudioContext();
        const source = audioContextRef.current.createMediaElementSource(audio);
        const analyser = audioContextRef.current.createAnalyser();
        analyser.fftSize = 64;
        source.connect(analyser);
        analyser.connect(audioContextRef.current.destination);
        sourceRef.current = source;
        analyserRef.current = analyser;

        animFrameRef.current = requestAnimationFrame(updateAnalyser);
        await audio.play();
        setState("playing");
      } catch {
        setState("idle");
        setCurrentSection(null);
      }
    },
    [currentSection, state, stopAll, updateAnalyser]
  );

  useEffect(() => {
    return () => {
      cancelAnimationFrame(animFrameRef.current);
      if (audioRef.current) audioRef.current.pause();
    };
  }, []);

  return (
    <GlobalAudioContext.Provider value={{ playSection, stopAll, currentSection, state }}>
      {children}

      {state !== "idle" && (
        <div className="fixed bottom-6 right-6 z-50 brutal-card bg-card px-5 py-4 flex items-center gap-4">
          {state === "loading" ? (
            <>
              <Loader2 className="size-5 animate-spin text-primary" />
              <span className="text-xs font-bold text-foreground uppercase">Generating audio...</span>
            </>
          ) : (
            <>
              <button
                onClick={() =>
                  currentSection &&
                  playSection(currentSection, currentLabel, "")
                }
                className="size-10 flex items-center justify-center bg-primary border-3 border-foreground hover:bg-accent transition-colors"
              >
                {state === "playing" ? (
                  <Pause className="size-4 text-foreground" />
                ) : (
                  <Volume2 className="size-4 text-foreground" />
                )}
              </button>
              <div className="flex flex-col gap-1">
                <span className="text-xs font-bold text-foreground uppercase">
                  {currentLabel}
                </span>
                <div className="flex items-center gap-3">
                  <WaveformVisualizer
                    data={analyserData}
                    barCount={20}
                    className="h-4"
                    active={state === "playing"}
                  />
                  <div className="relative h-2 w-20 bg-muted border-2 border-foreground overflow-hidden">
                    <div
                      className="absolute inset-y-0 left-0 bg-primary transition-all"
                      style={{ width: `${progress}%` }}
                    />
                  </div>
                </div>
              </div>
              <button
                onClick={stopAll}
                className="size-8 flex items-center justify-center bg-muted border-2 border-foreground hover:bg-chart-5 transition-colors"
              >
                <X className="size-4 text-foreground" />
              </button>
            </>
          )}
        </div>
      )}
    </GlobalAudioContext.Provider>
  );
}
