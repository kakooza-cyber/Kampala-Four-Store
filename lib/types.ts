export interface ApkAsset {
  id: number;
  name: string;
  sizeBytes: number;
  sizeFormatted: string;
  downloadUrl: string;
  downloadCount: number;
  contentType: string;
  updatedAt: string;
}

export type ChecksumAsset = ApkAsset;

export interface StoreRelease {
  id: number;
  tagName: string;
  version: string;
  name: string;
  publishedAt: string;
  publishedDateFormatted: string;
  notes: string;
  htmlUrl: string;
  prerelease: boolean;
  apkAsset: ApkAsset | null;
  checksumAsset: ChecksumAsset | null;
  otherAssetsCount: number;
}

export type ReleaseFeedStatus = "ready" | "no_apk_release" | "error";

export type DiagnosticCategory =
  | "ok"
  | "missing_token"
  | "unauthorized"
  | "forbidden"
  | "rate_limited"
  | "not_found"
  | "http_error"
  | "network_error";

export interface ReleaseDiagnosticEndpointStatus {
  endpoint: string;
  httpStatus: number | null;
  category: DiagnosticCategory;
}

export interface ReleaseDiagnosticResult {
  tokenPresent: boolean;
  checkedAt: string;
  repository: ReleaseDiagnosticEndpointStatus;
  releases: ReleaseDiagnosticEndpointStatus;
}

export interface ReleasesFeedResult {
  status: ReleaseFeedStatus;
  repoOwner: string;
  repoName: string;
  repoUrl: string;
  repoReleasesUrl: string;
  checkedAt: string;
  latestApkRelease: StoreRelease | null;
  allReleases: StoreRelease[];
  message: string | null;
  diagnostic?: ReleaseDiagnosticResult;
}
