"use client";

import { useState } from "react";
import Image, { StaticImageData } from "next/image";
import { Expand, X } from "lucide-react";
import gameplayImg from "@/src/assets/images/screenshot_gameplay_board_1796919601164.jpg";
import modesImg from "@/src/assets/images/screenshot_modes_menu_1796919603134.jpg";
import victoryImg from "@/src/assets/images/screenshot_match_victory_1796919602303.jpg";

interface ScreenshotItem {
  id: string;
  title: string;
  caption: string;
  src: StaticImageData;
  alt: string;
}

const SCREENSHOTS: ScreenshotItem[] = [
  {
    id: "gameplay",
    title: "7x6 Classic Board",
    caption: "Tap any column to drop your crimson or gold disc with clean turn tracking.",
    src: gameplayImg,
    alt: "Kampala Four gameplay board showing red and yellow discs in a 7 by 6 grid",
  },
  {
    id: "modes",
    title: "Solo AI & Pass-and-Play",
    caption: "Switch between local two-player matches and three AI difficulty levels.",
    src: modesImg,
    alt: "Kampala Four game modes menu showing Pass and Play and vs Computer options",
  },
  {
    id: "victory",
    title: "Instant Win Highlight",
    caption: "Winning horizontal, vertical, or diagonal alignments light up immediately.",
    src: victoryImg,
    alt: "Kampala Four victory screen highlighting four connected golden discs",
  },
];

const FEATURES = [
  {
    num: "01.",
    title: "Pass & Play + Built-In AI",
    description:
      "Play face-to-face on one Android phone or test your tactics against Easy, Medium, and Hard computer opponents.",
  },
  {
    num: "02.",
    title: "One-Handed Thumb Controls",
    description:
      "Large column drop targets and responsive feedback make quick matches effortless on 5-inch to 6.8-inch screens.",
  },
  {
    num: "03.",
    title: "100% Offline Gameplay",
    description:
      "Once installed via APK, every match runs directly on your device without needing mobile data or an account.",
  },
  {
    num: "04.",
    title: "Lightweight Android Build",
    description:
      "Streamlined asset size keeps downloads fast over cellular networks and leaves storage free on your phone.",
  },
];

export default function ScreenshotsFeaturesSection() {
  const [failedIds, setFailedIds] = useState<Record<string, boolean>>({});
  const [activeShot, setActiveShot] = useState<ScreenshotItem | null>(null);

  return (
    <section
      id="screenshots"
      className="border-b border-[#E5E2DC] bg-white py-12 sm:py-16 lg:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-semibold tracking-wide text-[#57534E]">
              In-Game Preview & Capabilities
            </p>
            <h2 className="mt-1 font-display text-2xl font-bold tracking-tight text-[#141413] sm:text-3xl text-balance">
              Built for Fast Matches & Clear Strategy
            </h2>
          </div>
          <p className="max-w-md text-sm text-[#57534E]">
            Tap any screenshot below to inspect the Android interface full-size.
          </p>
        </div>

        {/* Screenshots: horizontal snap on mobile, 3 columns on desktop */}
        <div className="mt-8 flex snap-x snap-mandatory gap-4 overflow-x-auto pb-2 md:grid md:grid-cols-3 md:gap-6 md:overflow-visible md:pb-0">
          {SCREENSHOTS.map((shot) => {
            const hasFailed = Boolean(failedIds[shot.id]);
            return (
              <div
                key={shot.id}
                className="w-[78vw] max-w-[300px] shrink-0 snap-start md:w-auto md:max-w-none"
              >
                <button
                  type="button"
                  onClick={() => setActiveShot(shot)}
                  aria-label={`Inspect ${shot.title} screenshot`}
                  className="group relative block w-full overflow-hidden rounded-2xl border border-[#E5E2DC] bg-[#141413] text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C81E1E]"
                >
                  <div className="relative aspect-[3/4] w-full bg-[#141413]">
                    {!hasFailed ? (
                      <Image
                        src={shot.src}
                        alt={shot.alt}
                        fill
                        sizes="(max-width: 768px) 78vw, 33vw"
                        referrerPolicy="no-referrer"
                        onError={() =>
                          setFailedIds((prev) => ({ ...prev, [shot.id]: true }))
                        }
                        className="object-cover transition-transform duration-200 group-hover:scale-[1.02]"
                      />
                    ) : (
                      <div className="flex h-full w-full flex-col items-center justify-center bg-[#1F1F1D] p-6 text-center text-white">
                        <span className="font-display text-lg font-bold">
                          {shot.title}
                        </span>
                        <span className="mt-2 text-xs text-[#A8A29E]">
                          Android Preview
                        </span>
                      </div>
                    )}
                  </div>

                  <span className="absolute right-3 bottom-3 inline-flex min-h-[36px] min-w-[36px] items-center justify-center rounded-lg border border-[#32322E] bg-[#141413] px-2.5 py-1 text-xs font-medium text-white opacity-90 transition-opacity duration-150 group-hover:opacity-100">
                    <Expand className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                </button>

                <div className="mt-3">
                  <h3 className="font-display text-base font-bold text-[#141413]">
                    {shot.title}
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed text-[#57534E]">
                    {shot.caption}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Features Grid: Clean 2x2 numbered grid */}
        <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:gap-6">
          {FEATURES.map((feature) => (
            <div
              key={feature.num}
              className="rounded-2xl border border-[#E5E2DC] bg-[#FAF9F6] p-6"
            >
              <h3 className="font-display text-lg font-bold text-[#141413]">
                <span className="mr-2 font-mono text-sm font-semibold text-[#C81E1E] tabular-nums">
                  {feature.num}
                </span>
                {feature.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#4A4945]">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Lightbox Modal for Screenshot Inspection */}
      {activeShot && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeShot.title}
          onClick={() => setActiveShot(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#141413]/90 p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-md overflow-hidden rounded-2xl border border-[#32322E] bg-[#141413] p-4"
          >
            <div className="mb-3 flex items-center justify-between gap-4">
              <h3 className="font-display text-base font-bold text-white">
                {activeShot.title}
              </h3>
              <button
                type="button"
                onClick={() => setActiveShot(null)}
                aria-label="Close preview"
                className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg border border-[#32322E] bg-[#1F1F1D] text-white hover:bg-[#2B2B28]"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <div className="relative aspect-[3/4] w-full overflow-hidden rounded-xl bg-[#1F1F1D]">
              <Image
                src={activeShot.src}
                alt={activeShot.alt}
                fill
                sizes="(max-width: 768px) 92vw, 448px"
                referrerPolicy="no-referrer"
                className="object-cover"
              />
            </div>

            <p className="mt-3 text-xs leading-relaxed text-[#D6D3CD]">
              {activeShot.caption}
            </p>
          </div>
        </div>
      )}
    </section>
  );
}
