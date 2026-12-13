"use client";

import React, { useRef, useState } from "react";
import { cn } from "@/lib/utils";
import { m, useReducedMotion } from "framer-motion";

export interface MusicPlayerProps extends React.HTMLAttributes<HTMLDivElement> {
  /** The source URL of the audio file */
  src: string;
  /** The URL of the album cover image */
  coverArt: string;
  trackLabel: string;
}

export function MusicPlayer({
  className,
  src,
  coverArt,
  trackLabel,
  ...props
}: MusicPlayerProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [playFailed, setPlayFailed] = useState(false);
  const audioRef = useRef<HTMLAudioElement>(null);
  const reduceMotion = useReducedMotion();

  function togglePlay() {
    const audio = audioRef.current;
    if (!audio) return;
    if (!audio.paused) {
      audio.pause();
      return;
    }
    setPlayFailed(false);
    audio.play().catch((error) => {
      if (error.name !== "AbortError") setPlayFailed(true);
    });
  }

  return (
    <div
      className={cn("relative inline-flex flex-col items-center", className)}
      {...props}
    >
      <audio
        ref={audioRef}
        src={src}
        preload="none"
        onPlaying={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
        onEnded={() => setIsPlaying(false)}
        hidden
      />

      <button
        type="button"
        className="record-control relative block cursor-pointer select-none rounded-full focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-emerald-200"
        onClick={togglePlay}
        aria-label={(isPlaying ? "Pause " : "Play ") + trackLabel}
      >
        {/* Tonearm */}
        <m.span
          className="absolute z-20 top-[-5%] right-[-10%] sm:top-[-8%] sm:right-[-15%] origin-top-right w-[60%] h-[15%] pointer-events-none"
          initial={{ rotate: 10 }}
          animate={{ rotate: isPlaying ? -20 : 10 }}
          transition={{ duration: reduceMotion ? 0 : 0.5, ease: "easeInOut" }}
        >
          {/* Tonearm base */}
          <span className="absolute top-0 right-0 w-8 h-8 md:w-10 md:h-10 rounded-full bg-zinc-400 dark:bg-zinc-600 shadow-md transform translate-x-1/2 -translate-y-1/2 border-4 border-zinc-200 dark:border-zinc-800 z-10" />
          {/* Tonearm stick & Needle */}
          <span className="absolute top-0 right-[10px] sm:right-[15px] w-[90%] h-2 md:h-3 bg-zinc-400 dark:bg-zinc-500 rounded-full origin-right -rotate-12 shadow-sm flex items-center justify-start">
            {/* Needle */}
            <span className="w-4 h-4 md:w-5 md:h-5 bg-zinc-800 dark:bg-zinc-300 rounded-full shadow-md transform -translate-x-1/2" />
          </span>
        </m.span>

        {/* Record Disc */}
        <span
          className={cn(
            "relative block w-full h-full rounded-full shadow-xl overflow-hidden shadow-black/30 bg-black animate-spin motion-reduce:animate-none"
          )}
          style={{
            animationDuration: "4s",
            animationPlayState: isPlaying ? "running" : "paused",
          }}
        >
          {/* Album Cover Background */}
          <span
            className="absolute inset-0 bg-cover bg-center opacity-90"
            style={{ backgroundImage: `url(${coverArt})` }}
          />

          {/* Grooves Overlay (Multiple dark gradient rings) */}
          <span
            className="absolute inset-0 rounded-full pointer-events-none"
            style={{
              background:
                "radial-gradient(circle, transparent 20%, rgba(0,0,0,0.4) 21%, transparent 22%, transparent 35%, rgba(0,0,0,0.5) 36%, transparent 37%, transparent 50%, rgba(0,0,0,0.3) 51%, transparent 52%, transparent 65%, rgba(0,0,0,0.6) 66%, transparent 67%, transparent 80%, rgba(0,0,0,0.4) 81%, transparent 82%)",
            }}
          />

          {/* Glare effect */}
          <span
            className="absolute inset-0 rounded-full pointer-events-none"
            style={{
              background:
                "linear-gradient(135deg, rgba(255,255,255,0.4) 0%, transparent 40%, 60%, rgba(255,255,255,0.2) 100%)",
            }}
          />

          {/* Center Hole and Label Area */}
          <span className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[12%] h-[12%] rounded-full bg-zinc-900 border border-zinc-700 shadow-inner flex items-center justify-center dark:border-white/10">
            {/* The very center pin hole */}
            <span className="w-2 h-2 md:w-2.5 md:h-2.5 bg-zinc-300 dark:bg-zinc-600 rounded-full shadow-inner border border-black/40 dark:border-white/10" />
          </span>
        </span>
      </button>
      {playFailed && <p role="status" className="mt-3 text-center text-sm">The audio is unavailable.</p>}
    </div>
  );
}
