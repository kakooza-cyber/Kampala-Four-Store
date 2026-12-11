import Image from "next/image";
import { REPO_RELEASES_URL, REPO_URL, WEB_GAME_URL } from "@/lib/github-releases";

export default function StoreFooter() {
  return (
    <footer className="bg-[#141413] py-12 text-[#FAF9F6]">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-8 border-b border-[#2A2A28] pb-8 md:flex-row md:items-start md:justify-between">
          <div className="max-w-sm">
            <div className="flex items-center gap-3">
              <div className="relative h-9 w-9 shrink-0 overflow-hidden rounded-xl border border-[#2A2A28] bg-black">
                <Image
                  src="/kampala-four-logo.jpg"
                  alt="Kampala Four logo"
                  fill
                  sizes="36px"
                  referrerPolicy="no-referrer"
                  className="object-contain"
                />
              </div>
              <span className="font-display text-lg font-bold tracking-tight text-white">
                Kampala Four Store
              </span>
            </div>
            <p className="mt-2 text-sm leading-relaxed text-[#A8A29E]">
              Dedicated Android APK distribution storefront for Kampala Four,
              powered automatically by published GitHub Releases.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-8 text-sm sm:gap-12">
            <div>
              <p className="text-xs font-semibold tracking-wide text-[#A8A29E]">
                Store Sections
              </p>
              <ul className="mt-3 space-y-2.5 text-[#D6D3CD]">
                <li>
                  <a href="#download" className="hover:text-white">
                    Download APK
                  </a>
                </li>
                <li>
                  <a href="#screenshots" className="hover:text-white">
                    Screenshots
                  </a>
                </li>
                <li>
                  <a href="#releases" className="hover:text-white">
                    Release History
                  </a>
                </li>
                <li>
                  <a href="#install" className="hover:text-white">
                    Android Install Guide
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <p className="text-xs font-semibold tracking-wide text-[#A8A29E]">
                Official Links
              </p>
              <ul className="mt-3 space-y-2.5 text-[#D6D3CD]">
                <li>
                  <a
                    href={REPO_RELEASES_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-white"
                  >
                    GitHub Releases
                  </a>
                </li>
                <li>
                  <a
                    href={REPO_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-white"
                  >
                    Game Repository
                  </a>
                </li>
                <li>
                  <a
                    href={WEB_GAME_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-white"
                  >
                    Web Edition
                  </a>
                </li>
                <li>
                  <a href="#support" className="hover:text-white">
                    Support
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-8 flex flex-col gap-2 text-xs text-[#A8A29E] sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getUTCFullYear()} Kampala Four Store.</p>
          <p>Android APK files are served directly from GitHub Releases.</p>
        </div>
      </div>
    </footer>
  );
}
