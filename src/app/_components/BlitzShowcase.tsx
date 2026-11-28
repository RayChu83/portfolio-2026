import Image from "next/image";
import { cn } from "@/lib/utils";
import dashboard from "../../../public/blitz/dashboard.png";

const VARIANTS = {
  section: {
    frame: "rounded-[clamp(24px,4.2vw,60px)] p-8 sm:p-12 lg:p-16",
    image: "rounded-[clamp(12px,2.1vw,30px)]",
    sizes: "(min-width: 768px) 65vw, 100vw",
  },
  tooltip: {
    frame: "w-[22rem] max-w-full rounded-2xl p-5",
    image: "rounded-lg",
    sizes: "22rem",
  },
};

/**
 * The Blitz dashboard screenshot floating over a drifting lavender backdrop.
 */
export default function BlitzShowcase({
  variant = "section",
}: {
  variant?: keyof typeof VARIANTS;
}) {
  const styles = VARIANTS[variant];
  return (
    <div
      className={cn(
        "relative isolate overflow-hidden [corner-shape:squircle] bg-[#e9defb]",
        styles.frame,
      )}
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 blur-3xl"
      >
        <span className="absolute -left-[10%] -top-[10%] size-[65%] rounded-full bg-[#c9b3f5] motion-safe:animate-[showcase-drift-a_14s_ease-in-out_infinite]" />
        <span className="absolute -bottom-[15%] -right-[10%] size-[70%] rounded-full bg-[#f0d9fb] motion-safe:animate-[showcase-drift-b_18s_ease-in-out_infinite]" />
        <span className="absolute left-[30%] top-[35%] size-[45%] rounded-full bg-[#b9c4f7] motion-safe:animate-[showcase-drift-c_22s_ease-in-out_infinite]" />
      </div>
      <div className="relative mx-auto w-full max-w-[88%]">
        <Image
          src={dashboard}
          alt="Blitz dashboard interface"
          sizes={styles.sizes}
          className={cn(
            "h-auto w-full [corner-shape:squircle] shadow-[0_10px_40px_-8px_rgba(0,0,0,0.10)] pointer-events-none",
            styles.image,
          )}
        />
      </div>
    </div>
  );
}
