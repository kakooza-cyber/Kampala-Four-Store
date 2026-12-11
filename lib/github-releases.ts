import {
  ApkAsset,
  ChecksumAsset,
  DiagnosticCategory,
  ReleaseDiagnosticEndpointStatus,
  ReleaseDiagnosticResult,
  ReleasesFeedResult,
  StoreRelease,
} from "./types";

export const REPO_OWNER = "kakooza-cyber";
export const REPO_NAME = "Kampala-Four-";
export const REPO_URL = `https://github.com/${REPO_OWNER}/${REPO_NAME}`;
export const REPO_RELEASES_URL = `${REPO_URL}/releases`;
export const REPO_ISSUES_URL = `${REPO_URL}/issues`;
export const WEB_GAME_URL = "https://kampala-four.vercel.app";

const GITHUB_REPO_API_URL = `https://api.github.com/repos/${REPO_OWNER}/${REPO_NAME}`;
const GITHUB_RELEASES_API_URL = `${GITHUB_REPO_API_URL}/releases`;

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

function mapAsset(
  raw: GitHubAssetResponse,
  fallbackContentType: string
): ApkAsset {
  return {
    id: raw.id,
    name: raw.name,
    sizeBytes: raw.size,
    sizeFormatted: formatBytes(raw.size),
    downloadUrl: `/api/releases/asset/${raw.id}`,
    downloadCount: raw.download_count ?? 0,
    contentType: raw.content_type || fallbackContentType,
    updatedAt: raw.updated_at,
  };
}

function mapGitHubRelease(raw: GitHubReleaseResponse): StoreRelease {
  const assets = Array.isArray(raw.assets) ? raw.assets : [];
  const rawApk = assets.find((asset) =>
    asset.name.toLowerCase().endsWith(".apk")
  );
  const rawChecksum = assets.find((asset) =>
    asset.name.toLowerCase().endsWith(".sha256")
  );

  const apkAsset: ApkAsset | null = rawApk
    ? mapAsset(rawApk, "application/vnd.android.package-archive")
    : null;

  const checksumAsset: ChecksumAsset | null = rawChecksum
    ? mapAsset(rawChecksum, "text/plain; charset=utf-8")
    : null;

  const publishedAt = raw.published_at || raw.created_at;
  const matchedCount = (rawApk ? 1 : 0) + (rawChecksum ? 1 : 0);
  const otherAssetsCount = Math.max(0, assets.length - matchedCount);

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
    checksumAsset,
    otherAssetsCount,
  };
}

function buildErrorResult(
  checkedAt: string,
  message: string
): ReleasesFeedResult {
  return {
    status: "error",
    repoOwner: REPO_OWNER,
    repoName: REPO_NAME,
    repoUrl: REPO_URL,
    repoReleasesUrl: REPO_RELEASES_URL,
    checkedAt,
    latestApkRelease: null,
    allReleases: [],
    message,
  };
}

export function getGitHubApiHeaders(token: string, accept = "application/vnd.github+json"): Record<string, string> {
  return {
    Accept: accept,
    Authorization: `Bearer ${token}`,
    "User-Agent": "Kampala-Four-Store",
    "X-GitHub-Api-Version": "2022-11-28",
  };
}

function classifyGitHubStatus(
  status: number,
  rateLimitRemaining: string | null
): DiagnosticCategory {
  if (status >= 200 && status < 300) {
    return "ok";
  }
  if (status === 401) {
    return "unauthorized";
  }
  if (status === 403) {
    return rateLimitRemaining === "0" ? "rate_limited" : "forbidden";
  }
  if (status === 404) {
    return "not_found";
  }
  return "http_error";
}

async function probeGitHubEndpoint(
  url: string,
  pathLabel: string,
  token: string | undefined
): Promise<ReleaseDiagnosticEndpointStatus> {
  if (!token) {
    return {
      endpoint: pathLabel,
      httpStatus: null,
      category: "missing_token",
    };
  }

  try {
    const response = await fetch(url, {
      method: "GET",
      headers: getGitHubApiHeaders(token),
      cache: "no-store",
    });

    return {
      endpoint: pathLabel,
      httpStatus: response.status,
      category: classifyGitHubStatus(
        response.status,
        response.headers.get("x-ratelimit-remaining")
      ),
    };
  } catch {
    return {
      endpoint: pathLabel,
      httpStatus: null,
      category: "network_error",
    };
  }
}

export async function runReleasesDiagnostic(): Promise<ReleaseDiagnosticResult> {
  const checkedAt = new Date().toISOString();
  const token = process.env.GITHUB_TOKEN?.trim();

  const [repository, releases] = await Promise.all([
    probeGitHubEndpoint(
      GITHUB_REPO_API_URL,
      `/repos/${REPO_OWNER}/${REPO_NAME}`,
      token
    ),
    probeGitHubEndpoint(
      GITHUB_RELEASES_API_URL,
      `/repos/${REPO_OWNER}/${REPO_NAME}/releases`,
      token
    ),
  ]);

  return {
    tokenPresent: Boolean(token),
    checkedAt,
    repository,
    releases,
  };
}

export async function fetchKampalaFourReleases(options?: {
  bypassCache?: boolean;
}): Promise<ReleasesFeedResult> {
  const checkedAt = new Date().toISOString();
  const token = process.env.GITHUB_TOKEN?.trim();

  if (!token) {
    return buildErrorResult(
      checkedAt,
      "Server configuration error: GITHUB_TOKEN is missing. Configure GITHUB_TOKEN in your server environment to load releases from the private repository."
    );
  }

  const headers = getGitHubApiHeaders(token);

  try {
    const response = await fetch(
      GITHUB_RELEASES_API_URL,
      options?.bypassCache
        ? { headers, cache: "no-store" }
        : { headers, next: { revalidate: 180 } }
    );

    if (response.status === 401) {
      return buildErrorResult(
        checkedAt,
        "GitHub authentication failed (401). Verify that the server GITHUB_TOKEN is valid and has not expired."
      );
    }

    if (response.status === 403) {
      const rateLimitRemaining = response.headers.get("x-ratelimit-remaining");
      const reason =
        rateLimitRemaining === "0"
          ? "GitHub API rate limit reached (403). Please try again in a few minutes."
          : "Access forbidden by GitHub (403). Ensure the server GITHUB_TOKEN has read access to the private repository.";
      return buildErrorResult(checkedAt, reason);
    }

    if (response.status === 404) {
      return buildErrorResult(
        checkedAt,
        "GitHub repository or releases endpoint not found (404). Verify kakooza-cyber/Kampala-Four- exists and GITHUB_TOKEN has access to this private repository."
      );
    }

    if (!response.ok) {
      return buildErrorResult(
        checkedAt,
        `GitHub Releases API returned status ${response.status}. Please try checking again shortly.`
      );
    }

    const payload = (await response.json()) as unknown;
    if (!Array.isArray(payload)) {
      return buildErrorResult(
        checkedAt,
        "Unexpected response format from GitHub Releases."
      );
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
    return buildErrorResult(
      checkedAt,
      "Could not connect to GitHub Releases right now. Please try again shortly."
    );
  }
}
