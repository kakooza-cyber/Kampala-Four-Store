"use client";

import { useState } from "react";
import { Check, CheckSquare, ShieldAlert, Square } from "lucide-react";

type InstallMethod = "chrome" | "files";

interface StepItem {
  num: string;
  title: string;
  chromeText: string;
  filesText: string;
}

const INSTALL_STEPS: StepItem[] = [
  {
    num: "01.",
    title: "Download the Kampala Four APK",
    chromeText:
      "Tap Download APK at the top of this page. If Chrome asks 'File might be harmful', tap Download anyway—this warning appears for all apps downloaded outside Google Play.",
    filesText:
      "Tap Download APK above to save the .apk installer file into your phone's Downloads folder.",
  },
  {
    num: "02.",
    title: "Allow Installs from Your Browser or Files",
    chromeText:
      "Tap the finished download notification or open Chrome's Downloads menu. When Android prompts 'For your security, your phone isn't allowed to install unknown apps from this source', tap Settings and switch Allow from this source ON for Chrome.",
    filesText:
      "Open the Files app (or Files by Google) and go to Downloads. Tap the Kampala Four .apk file, then tap Settings on the prompt to allow installing apps from Files.",
  },
  {
    num: "03.",
    title: "Confirm & Install Kampala Four",
    chromeText:
      "Return to the install dialog and tap Install. Android will unpack and verify the app in a few seconds.",
    filesText:
      "Tap Install on the confirmation dialog and wait for Android to finish setting up the app package.",
  },
  {
    num: "04.",
    title: "Launch & Play Offline",
    chromeText:
      "Tap Open to launch Kampala Four from your home screen or app drawer. You can delete the .apk file later to free space.",
    filesText:
      "Tap Open to start playing right away. Future updates downloaded here will upgrade cleanly without erasing your app.",
  },
];

export default function AndroidInstallSection() {
  const [method, setMethod] = useState<InstallMethod>("chrome");
  const [completedSteps, setCompletedSteps] = useState<Record<string, boolean>>(
    {}
  );

  const toggleStep = (num: string) => {
    setCompletedSteps((prev) => ({ ...prev, [num]: !prev[num] }));
  };

  const completedCount = Object.values(completedSteps).filter(Boolean).length;

  return (
    <section
      id="install"
      className="border-b border-[#E5E2DC] bg-[#F2EFE9] py-12 sm:py-16 lg:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-semibold tracking-wide text-[#57534E]">
              Android Sideloading Guide · Android 8.0+
            </p>
            <h2 className="mt-1 font-display text-2xl font-bold tracking-tight text-[#141413] sm:text-3xl text-balance">
              How to Install the APK on Your Phone
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-[#4A4945]">
              Follow these four steps directly on your Android device. Tap any
              step to check it off as you go ({completedCount}/4 completed).
            </p>
          </div>

          {/* Method Switcher */}
          <div
            role="tablist"
            aria-label="Android install method"
            className="inline-flex self-start rounded-xl border border-[#D6D3CD] bg-[#E8E4DC] p-1 sm:self-auto"
          >
            <button
              type="button"
              role="tab"
              aria-selected={method === "chrome"}
              onClick={() => setMethod("chrome")}
              className={`min-h-[40px] rounded-lg px-3.5 py-2 text-xs font-semibold whitespace-nowrap transition-colors duration-150 ${
                method === "chrome"
                  ? "bg-white text-[#141413]"
                  : "text-[#57534E] hover:text-[#141413]"
              }`}
            >
              Using Chrome
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={method === "files"}
              onClick={() => setMethod("files")}
              className={`min-h-[40px] rounded-lg px-3.5 py-2 text-xs font-semibold whitespace-nowrap transition-colors duration-150 ${
                method === "files"
                  ? "bg-white text-[#141413]"
                  : "text-[#57534E] hover:text-[#141413]"
              }`}
            >
              Using Files App
            </button>
          </div>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-2 lg:gap-6">
          {INSTALL_STEPS.map((step) => {
            const checked = Boolean(completedSteps[step.num]);
            const bodyText =
              method === "chrome" ? step.chromeText : step.filesText;

            return (
              <button
                key={step.num}
                type="button"
                onClick={() => toggleStep(step.num)}
                aria-pressed={checked}
                className={`flex min-h-[132px] w-full items-start gap-4 rounded-2xl border p-5 text-left transition-colors duration-150 sm:p-6 ${
                  checked
                    ? "border-[#15803D] bg-white"
                    : "border-[#D6D3CD] bg-white hover:border-[#141413]"
                }`}
              >
                <span className="mt-0.5 shrink-0 text-[#141413]">
                  {checked ? (
                    <CheckSquare
                      className="h-5 w-5 text-[#15803D]"
                      aria-hidden="true"
                    />
                  ) : (
                    <Square
                      className="h-5 w-5 text-[#78716C]"
                      aria-hidden="true"
                    />
                  )}
                </span>

                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-display text-base font-bold text-[#141413]">
                      <span className="mr-2 font-mono text-sm font-semibold text-[#C81E1E] tabular-nums">
                        {step.num}
                      </span>
                      {step.title}
                    </h3>
                    {checked && (
                      <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#15803D] whitespace-nowrap">
                        <Check className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Done</span>
                      </span>
                    )}
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-[#4A4945]">
                    {bodyText}
                  </p>
                </div>
              </button>
            );
          })}
        </div>

        {/* Helpful Android Safety / Troubleshooting Strip */}
        <div className="mt-6 rounded-2xl border border-[#D6D3CD] bg-white p-5 sm:p-6">
          <div className="flex items-start gap-3.5">
            <ShieldAlert
              className="mt-0.5 h-5 w-5 shrink-0 text-[#B45309]"
              aria-hidden="true"
            />
            <div>
              <h3 className="font-display text-sm font-bold text-[#141413]">
                Seeing &ldquo;App not installed&rdquo; or Play Protect notices?
              </h3>
              <p className="mt-1 text-sm leading-relaxed text-[#4A4945]">
                Make sure you have at least 100 MB of free storage and are not
                installing over a debug test build with a different signing key.
                If an older test build is installed, uninstall it first before
                installing the latest GitHub Release APK.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
