import { ApkAsset, ReleasesFeedResult, StoreRelease } from "./types";

export const REPO_OWNER = "kakooza-cyber";
export const REPO_NAME = "Kampala-Four-";
export const REPO_URL = `https://github.com/${REPO_OWNER}/${REPO_NAME}`;
export const REPO_RELEASES_URL = `${REPO_URL}/releases`;
export const REPO_ISSUES_URL = `${REPO_URL}/issues`;
export const WEB_GAME_URL = "https://kampala-four.vercel.app";

interface GitHubAssetResponse {
  id: number;
  name: string;
  size: number;
  browser_download_url: string;
  download_count: number;
  content_type: string;
  updated_at: string;
}

interface GitHubReleaseResponse {
  id: number;
  tag_name: string;
  name: string | null;
  body: string | null;
  draft: boolean;
  prerelease: boolean;
  published_at: string | null;
  created_at: string;
  html_url: string;
  assets: GitHubAssetResponse[];
}

export function formatBytes(bytes: number): string {
  if (!Number.isFinite(bytes) || bytes <= 0) {
    return "0 B";
  }
  const units = ["B", "KB", "MB", "GB"];
  let value = bytes;
  let unitIndex = 0;
  while (value >= 1024 && unitIndex < units.length - 1) {
    value /= 1024;
    unitIndex += 1;
  }
  const decimals = unitIndex >= 2 ? 1 : 0;
  return `${value.toFixed(decimals)} ${units[unitIndex]}`;
}

export function formatReleaseDate(isoDate: string): string {
  const parsed = new Date(isoDate);
  if (Number.isNaN(parsed.getTime())) {
    return "Date unavailable";
  }
  return new Intl.DateTimeFormat("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
    timeZone: "UTC",
  }).format(parsed);
}

function normalizeVersion(tagName: string): string {
  const trimmed = tagName.trim();
  if (!trimmed) {
    return "Unversioned";
  }
  return trimmed.startsWith("v") || trimmed.startsWith("V")
    ? trimmed
    : `v${trimmed}`;
}

function mapGitHubRelease(raw: GitHubReleaseResponse): StoreRelease {
  const assets = Array.isArray(raw.assets) ? raw.assets : [];
  const rawApk = assets.find((asset) =>
    asset.name.toLowerCase().endsWith(".apk")
  );

  const apkAsset: ApkAsset | null = rawApk
    ? {
        id: rawApk.id,
        name: rawApk.name,
        sizeBytes: rawApk.size,
        sizeFormatted: formatBytes(rawApk.size),
        downloadUrl: rawApk.browser_download_url,
        downloadCount: rawApk.download_count ?? 0,
        contentType:
          rawApk.content_type || "application/vnd.android.package-archive",
        updatedAt: rawApk.updated_at,
      }
    : null;

  const publishedAt = raw.published_at || raw.created_at;
  const nonApkCount = rawApk ? Math.max(0, assets.length - 1) : assets.length;

  return {
    id: raw.id,
    tagName: raw.tag_name,
    version: normalizeVersion(raw.tag_name),
    name: raw.name?.trim() || raw.tag_name,
    publishedAt,
    publishedDateFormatted: formatReleaseDate(publishedAt),
    notes: raw.body?.trim() || "",
    htmlUrl: raw.html_url,
    prerelease: Boolean(raw.prerelease),
    apkAsset,
    otherAssetsCount: nonApkCount,
  };
}

export async function fetchKampalaFourReleases(options?: {
  bypassCache?: boolean;
}): Promise<ReleasesFeedResult> {
  const checkedAt = new Date().toISOString();
  const endpoint = `https://api.github.com/repos/${REPO_OWNER}/${REPO_NAME}/releases?per_page=20`;

  const headers: Record<string, string> = {
    Accept: "application/vnd.github+json",
    "User-Agent": "Kampala-Four-Store",
    "X-GitHub-Api-Version": "2022-11-28",
  };

  if (process.env.GITHUB_TOKEN) {
    headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
  }

  try {
    const response = await fetch(
      endpoint,
      options?.bypassCache
        ? { headers, cache: "no-store" }
        : { headers, next: { revalidate: 180 } }
    );

    if (response.status === 404) {
      return {
        status: "no_apk_release",
        repoOwner: REPO_OWNER,
        repoName: REPO_NAME,
        repoUrl: REPO_URL,
        repoReleasesUrl: REPO_RELEASES_URL,
        checkedAt,
        latestApkRelease: null,
        allReleases: [],
        message:
          "No published releases were found for kakooza-cyber/Kampala-Four- yet.",
      };
    }

    if (!response.ok) {
      const rateLimitRemaining = response.headers.get("x-ratelimit-remaining");
      const reason =
        response.status === 403 && rateLimitRemaining === "0"
          ? "GitHub API rate limit reached temporarily. Please try again in a few minutes or open GitHub Releases directly."
          : `GitHub Releases returned status ${response.status}. Please try checking again shortly.`;

      return {
        status: "error",
        repoOwner: REPO_OWNER,
        repoName: REPO_NAME,
        repoUrl: REPO_URL,
        repoReleasesUrl: REPO_RELEASES_URL,
        checkedAt,
        latestApkRelease: null,
        allReleases: [],
        message: reason,
      };
    }

    const payload = (await response.json()) as unknown;
    if (!Array.isArray(payload)) {
      return {
        status: "error",
        repoOwner: REPO_OWNER,
        repoName: REPO_NAME,
        repoUrl: REPO_URL,
        repoReleasesUrl: REPO_RELEASES_URL,
        checkedAt,
        latestApkRelease: null,
        allReleases: [],
        message: "Unexpected response format from GitHub Releases.",
      };
    }

    const publishedReleases = (payload as GitHubReleaseResponse[])
      .filter((rel) => !rel.draft)
      .sort(
        (a, b) =>
          new Date(b.published_at || b.created_at).getTime() -
          new Date(a.published_at || a.created_at).getTime()
      )
      .map(mapGitHubRelease);

    const stableApkRelease = publishedReleases.find(
      (rel) => rel.apkAsset !== null && !rel.prerelease
    );
    const anyApkRelease = publishedReleases.find(
      (rel) => rel.apkAsset !== null
    );
    const latestApkRelease = stableApkRelease || anyApkRelease || null;

    if (!latestApkRelease) {
      const hasNonApkReleases = publishedReleases.length > 0;
      return {
        status: "no_apk_release",
        repoOwner: REPO_OWNER,
        repoName: REPO_NAME,
        repoUrl: REPO_URL,
        repoReleasesUrl: REPO_RELEASES_URL,
        checkedAt,
        latestApkRelease: null,
        allReleases: publishedReleases,
        message: hasNonApkReleases
          ? "Published releases exist on GitHub, but none include an Android .apk file yet."
          : "No APK release has been published yet in kakooza-cyber/Kampala-Four-. As soon as a release with a .apk asset is published, it will appear here automatically.",
      };
    }

    return {
      status: "ready",
      repoOwner: REPO_OWNER,
      repoName: REPO_NAME,
      repoUrl: REPO_URL,
      repoReleasesUrl: REPO_RELEASES_URL,
      checkedAt,
      latestApkRelease,
      allReleases: publishedReleases,
      message: null,
    };
  } catch {
    return {
      status: "error",
      repoOwner: REPO_OWNER,
      repoName: REPO_NAME,
      repoUrl: REPO_URL,
      repoReleasesUrl: REPO_RELEASES_URL,
      checkedAt,
      latestApkRelease: null,
      allReleases: [],
      message:
        "Could not connect to GitHub Releases right now. Check your connection or open the repository releases page directly.",
    };
  }
}
