"use client";

import { useCallback, useState } from "react";
import { MotionConfig } from "motion/react";
import { ReleasesFeedResult } from "@/lib/types";
import StoreHeader from "./StoreHeader";
import HeroDownloadSection from "./HeroDownloadSection";
import ScreenshotsFeaturesSection from "./ScreenshotsFeaturesSection";
import ReleaseHistorySection from "./ReleaseHistorySection";
import AndroidInstallSection from "./AndroidInstallSection";
import SupportContactSection from "./SupportContactSection";
import StoreFooter from "./StoreFooter";

interface StoreClientShellProps {
  initialFeed: ReleasesFeedResult;
}

export default function StoreClientShell({
  initialFeed,
}: StoreClientShellProps) {
  const [feed, setFeed] = useState<ReleasesFeedResult>(initialFeed);
  const [isRefreshing, setIsRefreshing] = useState(false);

  const handleRefresh = useCallback(async () => {
    setIsRefreshing(true);
    try {
      const response = await fetch("/api/releases?refresh=1", {
        cache: "no-store",
      });
      if (response.ok) {
        const fresh = (await response.json()) as ReleasesFeedResult;
        setFeed(fresh);
      }
    } catch {
      // Keep current feed visible if client refresh fails
    } finally {
      setIsRefreshing(false);
    }
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div id="top" className="flex min-h-screen flex-col bg-[#FAF9F6]">
        <StoreHeader />
        <main className="flex-1">
          <HeroDownloadSection
            feed={feed}
            isRefreshing={isRefreshing}
            onRefresh={handleRefresh}
          />
          <ScreenshotsFeaturesSection />
          <ReleaseHistorySection
            feed={feed}
            isRefreshing={isRefreshing}
            onRefresh={handleRefresh}
          />
          <AndroidInstallSection />
          <SupportContactSection />
        </main>
        <StoreFooter />
      </div>
    </MotionConfig>
  );
}
