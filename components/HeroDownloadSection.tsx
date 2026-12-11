"use client";

import { useState } from "react";
import Image from "next/image";
import {
  AlertCircle,
  ArrowUpRight,
  Calendar,
  Download,
  FileArchive,
  RefreshCw,
  ShieldCheck,
  Smartphone,
  Tag,
} from "lucide-react";
import { motion } from "motion/react";
import { ReleasesFeedResult } from "@/lib/types";
import { WEB_GAME_URL } from "@/lib/github-releases";

interface HeroDownloadSectionProps {
  feed: ReleasesFeedResult;
  isRefreshing: boolean;
  onRefresh: () => Promise<void>;
}

export default function HeroDownloadSection({
  feed,
  isRefreshing,
  onRefresh,
}: HeroDownloadSectionProps) {
  const [iconFailed, setIconFailed] = useState(false);
  const latestApk = feed.latestApkRelease?.apkAsset ?? null;
  const latestChecksum = feed.latestApkRelease?.checksumAsset ?? null;
  const latestRelease = feed.latestApkRelease;

  return (
    <section
      id="download"
      className="border-b border-[#E5E2DC] bg-[#FAF9F6] py-10 sm:py-14 lg:py-20"
    >
      <div className="mx-auto grid max-w-6xl grid-cols-1 items-stretch gap-8 px-4 sm:px-6 lg:grid-cols-12 lg:gap-10 lg:px-8">
        {/* Left Column: Game Introduction */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.2 }}
          className="flex flex-col justify-between lg:col-span-7"
        >
          <div>
            <p className="text-xs font-semibold tracking-wide text-[#C81E1E]">
              Official Android APK Store · Direct GitHub Distribution
            </p>

            <h1 className="mt-3 font-display text-[clamp(2.25rem,4.5vw,3.75rem)] leading-[1.06] font-bold tracking-tight text-[#141413] text-balance">
              Kampala Four for Android.
            </h1>

            <p className="mt-4 max-w-xl text-base leading-relaxed text-[#4A4945] sm:text-lg">
              Drop red and gold discs, control the center column, and line up
              four in a row. Built for crisp touch play on Android phones,
              whether you are challenging the built-in AI or playing face to
              face offline.
            </p>

            {/* App Identity Row */}
            <div className="mt-8 flex items-center gap-4 border-y border-[#E5E2DC] py-5">
              <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-2xl border border-[#E5E2DC] bg-black">
                {!iconFailed ? (
                  <Image
                    src="/kampala-four-logo.jpg"
                    alt="Kampala Four app icon"
                    fill
                    sizes="64px"
                    referrerPolicy="no-referrer"
                    onError={() => setIconFailed(true)}
                    className="object-contain"
                    priority
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center bg-[#141413] text-xs font-bold text-[#FACC15]">
                    K4
                  </div>
                )}
              </div>

              <div className="min-w-0">
                <div className="font-display text-lg font-bold text-[#141413]">
                  Kampala Four
                </div>
                <div className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-medium text-[#57534E]">
                  <span>Connect Four Strategy</span>
                  <span aria-hidden="true">·</span>
                  <span>Android 8.0+</span>
                  <span aria-hidden="true">·</span>
                  <span>Offline Ready</span>
                  <span aria-hidden="true">·</span>
                  <span>Free APK</span>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm">
            <a
              href="#install"
              className="inline-flex min-h-[44px] items-center font-semibold text-[#141413] underline underline-offset-4 transition-colors duration-150 hover:text-[#C81E1E]"
            >
              How to install an APK on Android
            </a>
            <a
              href={WEB_GAME_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center gap-1.5 font-medium text-[#57534E] transition-colors duration-150 hover:text-[#141413]"
            >
              <span>Play web edition (kampala-four.vercel.app)</span>
              <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
            </a>
          </div>
        </motion.div>

        {/* Right Column: Prominent Download APK Card */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.2, delay: 0.05 }}
          className="flex flex-col justify-between rounded-2xl border border-[#2A2A28] bg-[#141413] p-6 text-[#FAF9F6] sm:p-8 lg:col-span-5"
        >
          <div>
            <div className="flex items-center justify-between gap-3 border-b border-[#2A2A28] pb-4">
              <div className="flex items-center gap-2">
                <Smartphone
                  className="h-4 w-4 text-[#FACC15]"
                  aria-hidden="true"
                />
                <span className="text-xs font-semibold tracking-wide text-[#D6D3CD]">
                  Latest Android Package
                </span>
              </div>

              <button
                type="button"
                onClick={onRefresh}
                disabled={isRefreshing}
                className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-[#32322E] bg-[#1F1F1D] px-3 py-1.5 text-xs font-medium text-[#FAF9F6] whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#2B2B28] disabled:opacity-60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FACC15]"
              >
                <RefreshCw
                  className={`h-3.5 w-3.5 ${isRefreshing ? "animate-spin" : ""}`}
                  aria-hidden="true"
                />
                <span>{isRefreshing ? "Checking..." : "Check Updates"}</span>
              </button>
            </div>

            {latestRelease && latestApk ? (
              <div className="mt-6">
                <div className="flex items-baseline justify-between gap-3">
                  <div>
                    <p className="text-xs text-[#A8A29E]">Current Version</p>
                    <p className="mt-1 font-mono text-3xl font-bold tracking-tight text-white tabular-nums">
                      {latestRelease.version}
                    </p>
                  </div>
                  {latestRelease.prerelease && (
                    <span className="rounded-md border border-[#524319] bg-[#242118] px-2.5 py-1 text-xs font-semibold text-[#FACC15]">
                      Pre-release
                    </span>
                  )}
                </div>

                <dl className="mt-6 grid grid-cols-2 gap-4 border-y border-[#2A2A28] py-4 text-sm">
                  <div>
                    <dt className="flex items-center gap-1.5 text-xs text-[#A8A29E]">
                      <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Release Date</span>
                    </dt>
                    <dd className="mt-1 font-medium text-[#FAF9F6] tabular-nums">
                      {latestRelease.publishedDateFormatted}
                    </dd>
                  </div>

                  <div>
                    <dt className="flex items-center gap-1.5 text-xs text-[#A8A29E]">
                      <FileArchive
                        className="h-3.5 w-3.5"
                        aria-hidden="true"
                      />
                      <span>APK File Size</span>
                    </dt>
                    <dd className="mt-1 font-mono font-semibold text-[#FAF9F6] tabular-nums">
                      {latestApk.sizeFormatted}
                    </dd>
                  </div>
                </dl>

                <div className="mt-4 flex items-center justify-between gap-2 text-xs text-[#A8A29E]">
                  <span className="truncate font-mono">{latestApk.name}</span>
                  {latestApk.downloadCount > 0 && (
                    <span className="shrink-0 tabular-nums">
                      {latestApk.downloadCount.toLocaleString()} downloads
                    </span>
                  )}
                </div>

                <div className="mt-6 space-y-3">
                  <a
                    href={latestApk.downloadUrl}
                    download={latestApk.name}
                    className="flex min-h-[52px] w-full items-center justify-center gap-2.5 rounded-xl bg-[#C81E1E] px-5 py-3 text-base font-semibold text-white whitespace-nowrap transition-colors duration-150 hover:bg-[#A51616] active:scale-[0.99] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FACC15]"
                  >
                    <Download className="h-5 w-5 shrink-0" aria-hidden="true" />
                    <span>Download APK ({latestApk.sizeFormatted})</span>
                  </a>

                  <div className="flex flex-wrap items-center justify-between gap-3 pt-1 text-xs text-[#A8A29E]">
                    <span className="inline-flex items-center gap-1.5">
                      <ShieldCheck
                        className="h-4 w-4 text-[#4ADE80]"
                        aria-hidden="true"
                      />
                      <span>Direct from GitHub Releases</span>
                    </span>

                    <div className="flex items-center gap-4">
                      {latestChecksum && (
                        <a
                          href={latestChecksum.downloadUrl}
                          download={latestChecksum.name}
                          className="font-mono font-medium text-[#FAF9F6] underline underline-offset-4 hover:text-[#FACC15]"
                        >
                          SHA-256 ({latestChecksum.sizeFormatted})
                        </a>
                      )}
                      <a
                        href={latestRelease.htmlUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 font-medium text-[#FAF9F6] underline underline-offset-4 hover:text-[#FACC15]"
                      >
                        <span>Release notes</span>
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <div className="mt-6">
                <div className="rounded-xl border border-[#524319] bg-[#242118] p-4">
                  <div className="flex items-start gap-3">
                    <AlertCircle
                      className="mt-0.5 h-5 w-5 shrink-0 text-[#FACC15]"
                      aria-hidden="true"
                    />
                    <div>
                      <h2 className="text-sm font-bold text-[#FACC15]">
                        {feed.status === "error"
                          ? "Unable to Load GitHub Releases"
                          : "No APK Release Published Yet"}
                      </h2>
                      <p className="mt-1.5 text-xs leading-relaxed text-[#E7E5E4]">
                        {feed.message ||
                          "No Android APK package is currently available in kakooza-cyber/Kampala-Four-."}
                      </p>
                    </div>
                  </div>
                </div>

                <dl className="mt-5 grid grid-cols-3 gap-3 border-y border-[#2A2A28] py-4 text-xs">
                  <div>
                    <dt className="flex items-center gap-1 text-[#A8A29E]">
                      <Tag className="h-3 w-3" aria-hidden="true" />
                      <span>Version</span>
                    </dt>
                    <dd className="mt-1 font-mono text-[#D6D3CD]">--</dd>
                  </div>
                  <div>
                    <dt className="flex items-center gap-1 text-[#A8A29E]">
                      <Calendar className="h-3 w-3" aria-hidden="true" />
                      <span>Release Date</span>
                    </dt>
                    <dd className="mt-1 font-mono text-[#D6D3CD]">--</dd>
                  </div>
                  <div>
                    <dt className="flex items-center gap-1 text-[#A8A29E]">
                      <FileArchive className="h-3 w-3" aria-hidden="true" />
                      <span>APK Size</span>
                    </dt>
                    <dd className="mt-1 font-mono text-[#D6D3CD]">--</dd>
                  </div>
                </dl>

                <div className="mt-6 flex flex-col gap-3">
                  <button
                    type="button"
                    onClick={onRefresh}
                    disabled={isRefreshing}
                    className="flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl bg-[#FACC15] px-5 py-3 text-sm font-bold text-[#141413] whitespace-nowrap transition-colors duration-150 hover:bg-[#EAB308] disabled:opacity-60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FACC15]"
                  >
                    <RefreshCw
                      className={`h-4 w-4 ${isRefreshing ? "animate-spin" : ""}`}
                      aria-hidden="true"
                    />
                    <span>
                      {isRefreshing
                        ? "Checking Repository..."
                        : "Check GitHub for APK Release"}
                    </span>
                  </button>

                  <a
                    href={feed.repoReleasesUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex min-h-[44px] w-full items-center justify-center gap-1.5 rounded-xl border border-[#32322E] bg-[#1F1F1D] px-4 py-2.5 text-xs font-semibold text-[#FAF9F6] transition-colors duration-150 hover:bg-[#2B2B28]"
                  >
                    <span>View Releases on GitHub</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>
            )}
          </div>

          <p className="mt-6 border-t border-[#2A2A28] pt-3 text-[11px] text-[#A8A29E]">
            Source:{" "}
            <a
              href={feed.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="font-mono text-[#D6D3CD] underline underline-offset-2 hover:text-white"
            >
              {feed.repoOwner}/{feed.repoName}
            </a>
          </p>
        </motion.div>
      </div>
    </section>
  );
}
