"use client";

import { useState } from "react";
import { BsVolumeMuteFill } from "react-icons/bs";
import { cn } from "@/lib/utils";

const VARIANTS = {
  section: {
    frame: "rounded-[clamp(24px,4.2vw,60px)]",
    muteToggle: true,
  },
  // A tooltip can't receive clicks, so it plays silently with no toggle.
  tooltip: {
    frame: "w-[22rem] max-w-full rounded-2xl",
    muteToggle: false,
  },
};

/**
 * The Unlevered product video, autoplaying muted and looping.
 */
export default function UnleveredShowcase({
  variant = "section",
}: {
  variant?: keyof typeof VARIANTS;
}) {
  const styles = VARIANTS[variant];
  // Starts muted so autoplay is allowed; a click on the video unmutes it.
  const [muted, setMuted] = useState(true);

  return (
    <div
      className={cn(
        "relative overflow-hidden [corner-shape:squircle] shadow-[0_10px_40px_-8px_rgba(0,0,0,0.10)]",
        styles.frame,
      )}
    >
      <video
        src="/unlevered/Unlevered%20Product%20Showcase.mp4"
        autoPlay
        muted={muted}
        loop
        playsInline
        preload="metadata"
        className="block h-auto w-full object-cover"
      />
      {styles.muteToggle && (
        <button
          type="button"
          onClick={() => setMuted((wasMuted) => !wasMuted)}
          aria-label={
            muted ? "Unmute product showcase" : "Mute product showcase"
          }
          className={`absolute inset-0 grid cursor-pointer place-items-center bg-black/50 text-white transition-opacity duration-300 motion-reduce:transition-none ${
            muted ? "opacity-100" : "opacity-0"
          }`}
        >
          <BsVolumeMuteFill
            className="size-[clamp(2.5rem,5vw,4.5rem)]"
            aria-hidden
          />
        </button>
      )}
    </div>
  );
}
