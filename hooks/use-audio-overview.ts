"use client";

import { useState, useRef, useCallback, useEffect } from "react";

type AudioState = "idle" | "loading" | "playing" | "paused";

const audioCache = new Map<string, string>();

export function useAudioOverview(sectionId: string, text: string, voiceId?: string) {
  const [state, setState] = useState<AudioState>("idle");
  const [progress, setProgress] = useState(0);
  const [analyserData, setAnalyserData] = useState<Uint8Array>(
    new Uint8Array(32)
  );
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

  const connectAudioContext = useCallback(
    (audio: HTMLAudioElement) => {
      if (!audioContextRef.current) {
        audioContextRef.current = new AudioContext();
      }
      if (!sourceRef.current) {
        const source =
          audioContextRef.current.createMediaElementSource(audio);
        const analyser = audioContextRef.current.createAnalyser();
        analyser.fftSize = 64;
        source.connect(analyser);
        analyser.connect(audioContextRef.current.destination);
        sourceRef.current = source;
        analyserRef.current = analyser;
      }
      animFrameRef.current = requestAnimationFrame(updateAnalyser);
    },
    [updateAnalyser]
  );

  const play = useCallback(async () => {
    if (state === "paused" && audioRef.current) {
      audioRef.current.play();
      setState("playing");
      animFrameRef.current = requestAnimationFrame(updateAnalyser);
      return;
    }

    setState("loading");

    try {
      // Include voiceId in cache key to support different voices
      const cacheKey = voiceId ? `${sectionId}-${voiceId}` : sectionId;
      let audioUrl = audioCache.get(cacheKey);

      if (!audioUrl) {
        const response = await fetch("/api/tts", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ text, voiceId }),
        });

        if (!response.ok) throw new Error("TTS request failed");

        const blob = await response.blob();
        audioUrl = URL.createObjectURL(blob);
        audioCache.set(cacheKey, audioUrl);
      }

      if (audioRef.current) {
        audioRef.current.pause();
        cancelAnimationFrame(animFrameRef.current);
      }

      const audio = new Audio(audioUrl);
      audio.crossOrigin = "anonymous";
      audioRef.current = audio;

      audio.addEventListener("timeupdate", () => {
        if (audio.duration) {
          setProgress((audio.currentTime / audio.duration) * 100);
        }
      });

      audio.addEventListener("ended", () => {
        setState("idle");
        setProgress(0);
        cancelAnimationFrame(animFrameRef.current);
        setAnalyserData(new Uint8Array(32));
      });

      connectAudioContext(audio);
      await audio.play();
      setState("playing");
    } catch {
      setState("idle");
    }
  }, [state, sectionId, text, voiceId, connectAudioContext, updateAnalyser]);

  const pause = useCallback(() => {
    if (audioRef.current) {
      audioRef.current.pause();
      setState("paused");
      cancelAnimationFrame(animFrameRef.current);
    }
  }, []);

  const stop = useCallback(() => {
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
      cancelAnimationFrame(animFrameRef.current);
    }
    setState("idle");
    setProgress(0);
    setAnalyserData(new Uint8Array(32));
  }, []);

  useEffect(() => {
    return () => {
      cancelAnimationFrame(animFrameRef.current);
      if (audioRef.current) {
        audioRef.current.pause();
      }
    };
  }, []);

  return { play, pause, stop, state, progress, analyserData };
}
