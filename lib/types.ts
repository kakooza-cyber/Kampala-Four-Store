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
}
