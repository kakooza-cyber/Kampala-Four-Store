"use client";

import { FormEvent, useState } from "react";
import {
  ArrowUpRight,
  Check,
  ChevronDown,
  ChevronUp,
  Copy,
  Globe,
  HelpCircle,
  MessageSquare,
} from "lucide-react";
import { REPO_ISSUES_URL, WEB_GAME_URL } from "@/lib/github-releases";

const FAQS = [
  {
    q: "How do updates work on Kampala Four Store?",
    a: "Every time a new release with an Android .apk file is published in the kakooza-cyber/Kampala-Four- GitHub repository, this store reads the release feed and updates the version number, release date, file size, update notes, and download link automatically.",
  },
  {
    q: "Why does Android warn about installing unknown apps?",
    a: "Android displays a standard permission prompt whenever you install an APK directly from a browser instead of Google Play. Downloading directly from this page retrieves the package straight from the official GitHub Release asset.",
  },
  {
    q: "Will I lose my game if I update to a newer APK?",
    a: "Standard signed release updates install right over your existing Kampala Four app and preserve your local data. Only switching between different signing keys requires uninstalling first.",
  },
  {
    q: "Can I play Kampala Four without installing an APK?",
    a: "Yes. You can play directly in any mobile or desktop browser on the web edition at kampala-four.vercel.app.",
  },
];

export default function SupportContactSection() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [subject, setSubject] = useState("");
  const [deviceInfo, setDeviceInfo] = useState("");
  const [details, setDetails] = useState("");
  const [formError, setFormError] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const buildIssueBody = () => {
    return [
      `Device / Android Version: ${deviceInfo.trim() || "Not specified"}`,
      "",
      "Issue / Question:",
      details.trim(),
    ].join("\n");
  };

  const handleOpenGitHubIssue = (e: FormEvent) => {
    e.preventDefault();
    if (!subject.trim() || !details.trim()) {
      setFormError("Please enter both a short summary and your question or issue.");
      return;
    }
    setFormError(null);

    const url = new URL(`${REPO_ISSUES_URL}/new`);
    url.searchParams.set("title", subject.trim());
    url.searchParams.set("body", buildIssueBody());
    window.open(url.toString(), "_blank", "noopener,noreferrer");
  };

  const handleCopySupportText = async () => {
    if (!subject.trim() && !details.trim()) {
      setFormError("Fill in a summary or message before copying.");
      return;
    }
    setFormError(null);
    const text = `Subject: ${subject.trim() || "Kampala Four APK Support"}\n${buildIssueBody()}`;
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setFormError("Clipboard access is blocked. Please submit via GitHub Issues.");
    }
  };

  return (
    <section id="support" className="bg-white py-12 sm:py-16 lg:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left: FAQ */}
          <div className="lg:col-span-6">
            <p className="text-xs font-semibold tracking-wide text-[#57534E]">
              Questions & Answers
            </p>
            <h2 className="mt-1 font-display text-2xl font-bold tracking-tight text-[#141413] sm:text-3xl text-balance">
              Frequently Asked Questions
            </h2>

            <div className="mt-6 divide-y divide-[#E5E2DC] rounded-2xl border border-[#E5E2DC] bg-[#FAF9F6]">
              {FAQS.map((item, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div key={item.q}>
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? null : idx)}
                      aria-expanded={isOpen}
                      className="flex min-h-[56px] w-full items-center justify-between gap-4 px-5 py-4 text-left transition-colors duration-150 hover:bg-[#F2EFE9]"
                    >
                      <span className="font-display text-sm font-bold text-[#141413] sm:text-base">
                        {item.q}
                      </span>
                      {isOpen ? (
                        <ChevronUp
                          className="h-4 w-4 shrink-0 text-[#57534E]"
                          aria-hidden="true"
                        />
                      ) : (
                        <ChevronDown
                          className="h-4 w-4 shrink-0 text-[#57534E]"
                          aria-hidden="true"
                        />
                      )}
                    </button>
                    {isOpen && (
                      <div className="px-5 pb-5 text-sm leading-relaxed text-[#4A4945]">
                        {item.a}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href={REPO_ISSUES_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-[#D6D3CD] bg-white px-4 py-2 text-sm font-semibold text-[#141413] transition-colors duration-150 hover:bg-[#F2EFE9]"
              >
                <HelpCircle className="h-4 w-4 text-[#C81E1E]" aria-hidden="true" />
                <span>Browse GitHub Issues</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href={WEB_GAME_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-[#D6D3CD] bg-white px-4 py-2 text-sm font-semibold text-[#141413] transition-colors duration-150 hover:bg-[#F2EFE9]"
              >
                <Globe className="h-4 w-4 text-[#57534E]" aria-hidden="true" />
                <span>Web Version</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Right: Support & Contact Composer */}
          <div className="lg:col-span-6">
            <div className="rounded-2xl border border-[#E5E2DC] bg-[#FAF9F6] p-6 sm:p-8">
              <div className="flex items-center gap-2 text-xs font-semibold tracking-wide text-[#C81E1E]">
                <MessageSquare className="h-4 w-4" aria-hidden="true" />
                <span>Support & Contact</span>
              </div>

              <h3 className="mt-2 font-display text-xl font-bold text-[#141413] sm:text-2xl">
                Need Help With an APK Install?
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-[#4A4945]">
                Describe your device and issue below to open a pre-filled
                support ticket on GitHub, or copy your diagnostic note.
              </p>

              <form onSubmit={handleOpenGitHubIssue} className="mt-6 space-y-4">
                <div>
                  <label
                    htmlFor="support-subject"
                    className="block text-xs font-semibold text-[#141413]"
                  >
                    Summary
                  </label>
                  <input
                    id="support-subject"
                    type="text"
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    placeholder="e.g., Install blocked on Android 14"
                    className="mt-1.5 min-h-[44px] w-full rounded-xl border border-[#D6D3CD] bg-white px-3.5 py-2.5 text-sm text-[#141413] placeholder:text-[#78716C] focus:border-[#141413] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="support-device"
                    className="block text-xs font-semibold text-[#141413]"
                  >
                    Phone Model & Android Version (optional)
                  </label>
                  <input
                    id="support-device"
                    type="text"
                    value={deviceInfo}
                    onChange={(e) => setDeviceInfo(e.target.value)}
                    placeholder="e.g., Samsung Galaxy A54 · Android 14"
                    className="mt-1.5 min-h-[44px] w-full rounded-xl border border-[#D6D3CD] bg-white px-3.5 py-2.5 text-sm text-[#141413] placeholder:text-[#78716C] focus:border-[#141413] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="support-details"
                    className="block text-xs font-semibold text-[#141413]"
                  >
                    Details
                  </label>
                  <textarea
                    id="support-details"
                    rows={4}
                    value={details}
                    onChange={(e) => setDetails(e.target.value)}
                    placeholder="Share what happened when downloading or installing the APK..."
                    className="mt-1.5 w-full rounded-xl border border-[#D6D3CD] bg-white px-3.5 py-2.5 text-sm text-[#141413] placeholder:text-[#78716C] focus:border-[#141413] focus:outline-none"
                  />
                </div>

                {formError && (
                  <p
                    role="alert"
                    className="rounded-lg border border-[#FCA5A5] bg-[#FEF2F2] px-3 py-2 text-xs font-medium text-[#B91C1C]"
                  >
                    {formError}
                  </p>
                )}

                <div className="flex flex-col gap-3 pt-1 sm:flex-row">
                  <button
                    type="submit"
                    className="inline-flex min-h-[48px] flex-1 items-center justify-center gap-2 rounded-xl bg-[#141413] px-5 py-2.5 text-sm font-semibold text-white whitespace-nowrap transition-colors duration-150 hover:bg-[#2B2B28]"
                  >
                    <span>Submit via GitHub Issues</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </button>

                  <button
                    type="button"
                    onClick={handleCopySupportText}
                    className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl border border-[#D6D3CD] bg-white px-4 py-2.5 text-sm font-semibold text-[#141413] whitespace-nowrap transition-colors duration-150 hover:bg-[#F2EFE9]"
                  >
                    {copied ? (
                      <>
                        <Check
                          className="h-4 w-4 text-[#15803D]"
                          aria-hidden="true"
                        />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-4 w-4" aria-hidden="true" />
                        <span>Copy Note</span>
                      </>
                    )}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
