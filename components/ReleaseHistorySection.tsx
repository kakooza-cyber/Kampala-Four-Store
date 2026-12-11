"use client";

import { useState } from "react";
import Markdown from "react-markdown";
import {
  ArrowUpRight,
  ChevronDown,
  ChevronUp,
  Download,
  History,
  RefreshCw,
} from "lucide-react";
import { ReleasesFeedResult } from "@/lib/types";

interface ReleaseHistorySectionProps {
  feed: ReleasesFeedResult;
  isRefreshing: boolean;
  onRefresh: () => Promise<void>;
}

export default function ReleaseHistorySection({
  feed,
  isRefreshing,
  onRefresh,
}: ReleaseHistorySectionProps) {
  const [expandedIds, setExpandedIds] = useState<Record<number, boolean>>(() => {
    const first = feed.latestApkRelease?.id ?? feed.allReleases[0]?.id;
    return first ? { [first]: true } : {};
  });

  const toggleRelease = (id: number) => {
    setExpandedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <section
      id="releases"
      className="border-b border-[#E5E2DC] bg-[#FAF9F6] py-12 sm:py-16 lg:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-semibold tracking-wide text-[#57534E]">
              Version History & Update Notes
            </p>
            <h2 className="mt-1 font-display text-2xl font-bold tracking-tight text-[#141413] sm:text-3xl text-balance">
              Release Changelog
            </h2>
            <p className="mt-2 text-sm text-[#57534E]">
              Automatically synced from GitHub Releases in{" "}
              <a
                href={feed.repoReleasesUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-mono text-xs font-medium text-[#141413] underline underline-offset-4 hover:text-[#C81E1E]"
              >
                {feed.repoOwner}/{feed.repoName}
              </a>
              .
            </p>
          </div>

          <button
            type="button"
            onClick={onRefresh}
            disabled={isRefreshing}
            className="inline-flex min-h-[44px] items-center justify-center gap-2 self-start rounded-xl border border-[#D6D3CD] bg-white px-4 py-2 text-sm font-semibold text-[#141413] whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#F2EFE9] disabled:opacity-60 sm:self-auto"
          >
            <RefreshCw
              className={`h-4 w-4 ${isRefreshing ? "animate-spin" : ""}`}
              aria-hidden="true"
            />
            <span>{isRefreshing ? "Checking GitHub..." : "Sync Releases"}</span>
          </button>
        </div>

        {feed.allReleases.length === 0 ? (
          <div className="mt-8 rounded-2xl border border-[#E5E2DC] bg-white p-6 sm:p-8">
            <div className="flex items-start gap-4">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#E5E2DC] bg-[#FAF9F6] text-[#141413]">
                <History className="h-5 w-5" aria-hidden="true" />
              </div>
              <div>
                <h3 className="font-display text-lg font-bold text-[#141413]">
                  {feed.status === "error"
                    ? "Release feed temporarily unavailable"
                    : "No releases published yet"}
                </h3>
                <p className="mt-1.5 max-w-2xl text-sm leading-relaxed text-[#4A4945]">
                  {feed.message ||
                    "No version history exists yet in kakooza-cyber/Kampala-Four-. Each published GitHub Release and its attached Android APK will appear here automatically."}
                </p>
                <div className="mt-5 flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={onRefresh}
                    disabled={isRefreshing}
                    className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-[#141413] px-4 py-2 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#2B2B28] disabled:opacity-60"
                  >
                    <RefreshCw
                      className={`h-4 w-4 ${isRefreshing ? "animate-spin" : ""}`}
                      aria-hidden="true"
                    />
                    <span>Check Again</span>
                  </button>
                  <a
                    href={feed.repoReleasesUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl border border-[#D6D3CD] bg-[#FAF9F6] px-4 py-2 text-sm font-semibold text-[#141413] transition-colors duration-150 hover:bg-[#F2EFE9]"
                  >
                    <span>Open GitHub Releases</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div className="mt-8 overflow-hidden rounded-2xl border border-[#E5E2DC] bg-white divide-y divide-[#E5E2DC]">
            {feed.allReleases.map((release) => {
              const isLatestApk = feed.latestApkRelease?.id === release.id;
              const isExpanded = Boolean(expandedIds[release.id]);

              return (
                <article key={release.id} className="p-5 sm:p-6">
                  <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                        <h3 className="font-mono text-lg font-bold text-[#141413] tabular-nums">
                          {release.version}
                        </h3>
                        {release.name && release.name !== release.tagName && (
                          <span className="font-display text-base font-semibold text-[#4A4945]">
                            {release.name}
                          </span>
                        )}
                      </div>

                      <div className="mt-1.5 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[#57534E]">
                        <span className="tabular-nums">
                          Released {release.publishedDateFormatted}
                        </span>
                        <span aria-hidden="true">·</span>
                        {release.apkAsset ? (
                          <span className="font-mono font-medium text-[#141413] tabular-nums">
                            {release.apkAsset.sizeFormatted}
                          </span>
                        ) : (
                          <span>No APK file attached</span>
                        )}
                        {isLatestApk && (
                          <>
                            <span aria-hidden="true">·</span>
                            <span className="font-semibold text-[#15803D]">
                              Latest APK Build
                            </span>
                          </>
                        )}
                        {release.prerelease && (
                          <>
                            <span aria-hidden="true">·</span>
                            <span className="font-semibold text-[#B45309]">
                              Pre-release
                            </span>
                          </>
                        )}
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-2 shrink-0">
                      {release.apkAsset && (
                        <a
                          href={release.apkAsset.downloadUrl}
                          download={release.apkAsset.name}
                          className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl bg-[#C81E1E] px-4 py-2 text-xs font-semibold text-white whitespace-nowrap transition-colors duration-150 hover:bg-[#A51616]"
                        >
                          <Download className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Download APK</span>
                        </a>
                      )}

                      <button
                        type="button"
                        onClick={() => toggleRelease(release.id)}
                        aria-expanded={isExpanded}
                        className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl border border-[#E5E2DC] bg-[#FAF9F6] px-3.5 py-2 text-xs font-semibold text-[#141413] whitespace-nowrap transition-colors duration-150 hover:bg-[#F2EFE9]"
                      >
                        <span>
                          {isExpanded ? "Hide Notes" : "Update Notes"}
                        </span>
                        {isExpanded ? (
                          <ChevronUp className="h-4 w-4" aria-hidden="true" />
                        ) : (
                          <ChevronDown className="h-4 w-4" aria-hidden="true" />
                        )}
                      </button>
                    </div>
                  </div>

                  {isExpanded && (
                    <div className="mt-4 border-t border-[#E5E2DC] pt-4">
                      {release.notes ? (
                        <div className="markdown-release text-sm text-[#4A4945]">
                          <Markdown>{release.notes}</Markdown>
                        </div>
                      ) : (
                        <p className="text-sm text-[#57534E]">
                          No release notes were provided for this version.
                        </p>
                      )}

                      <div className="mt-4 flex flex-wrap items-center justify-between gap-2 text-xs text-[#57534E]">
                        <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                          {release.apkAsset ? (
                            <span className="font-mono">
                              Package: {release.apkAsset.name}
                            </span>
                          ) : (
                            <span>Source release only</span>
                          )}
                          {release.checksumAsset && (
                            <a
                              href={release.checksumAsset.downloadUrl}
                              download={release.checksumAsset.name}
                              className="font-mono font-medium text-[#141413] underline underline-offset-4 hover:text-[#C81E1E]"
                            >
                              SHA-256: {release.checksumAsset.name}
                            </a>
                          )}
                        </div>
                        <a
                          href={release.htmlUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 font-semibold text-[#141413] underline underline-offset-4 hover:text-[#C81E1E]"
                        >
                          <span>View on GitHub</span>
                          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </a>
                      </div>
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
