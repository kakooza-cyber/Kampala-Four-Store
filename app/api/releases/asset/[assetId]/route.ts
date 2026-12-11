import { NextRequest, NextResponse } from "next/server";
import {
  REPO_NAME,
  REPO_OWNER,
  fetchKampalaFourReleases,
  getGitHubApiHeaders,
} from "@/lib/github-releases";

export const dynamic = "force-dynamic";

const ALLOWED_REDIRECT_HOSTS = new Set([
  "objects.githubusercontent.com",
  "release-assets.githubusercontent.com",
  "github.com",
  "codeload.github.com",
]);

function isSafeRedirectUrl(rawUrl: string): boolean {
  try {
    const parsed = new URL(rawUrl);
    if (parsed.protocol !== "https:") {
      return false;
    }
    return (
      ALLOWED_REDIRECT_HOSTS.has(parsed.hostname) ||
      parsed.hostname.endsWith(".githubusercontent.com")
    );
  } catch {
    return false;
  }
}

export async function GET(
  _request: NextRequest,
  context: { params: Promise<{ assetId: string }> }
) {
  const { assetId } = await context.params;

  if (!/^\d+$/.test(assetId)) {
    return NextResponse.json(
      { error: "Invalid release asset identifier." },
      { status: 400, headers: { "Cache-Control": "no-store" } }
    );
  }

  const token = process.env.GITHUB_TOKEN?.trim();
  if (!token) {
    return NextResponse.json(
      {
        error:
          "Server configuration error: GITHUB_TOKEN is missing on the server.",
      },
      { status: 500, headers: { "Cache-Control": "no-store" } }
    );
  }

  const numericAssetId = Number(assetId);
  const feed = await fetchKampalaFourReleases();

  if (feed.status === "error") {
    return NextResponse.json(
      { error: feed.message || "Unable to verify release asset." },
      { status: 502, headers: { "Cache-Control": "no-store" } }
    );
  }

  const matchedAsset = feed.allReleases
    .flatMap((rel) => [rel.apkAsset, rel.checksumAsset])
    .find((asset) => asset !== null && asset.id === numericAssetId);

  if (!matchedAsset) {
    return NextResponse.json(
      { error: "Release asset not found in published releases." },
      { status: 404, headers: { "Cache-Control": "no-store" } }
    );
  }

  const assetApiUrl = `https://api.github.com/repos/${REPO_OWNER}/${REPO_NAME}/releases/assets/${numericAssetId}`;

  try {
    const githubRes = await fetch(assetApiUrl, {
      headers: getGitHubApiHeaders(token, "application/octet-stream"),
      redirect: "manual",
      cache: "no-store",
    });

    if (githubRes.status >= 300 && githubRes.status < 400) {
      const location = githubRes.headers.get("location");
      if (location && isSafeRedirectUrl(location)) {
        return NextResponse.redirect(location, {
          status: 302,
          headers: { "Cache-Control": "no-store" },
        });
      }
    }

    if (githubRes.ok && githubRes.body) {
      const safeFileName = matchedAsset.name.replace(/[^\w.\-]/g, "_");
      return new NextResponse(githubRes.body, {
        status: 200,
        headers: {
          "Content-Type":
            matchedAsset.contentType || "application/octet-stream",
          "Content-Disposition": `attachment; filename="${safeFileName}"`,
          "Cache-Control": "no-store",
        },
      });
    }

    if (githubRes.status === 401 || githubRes.status === 403 || githubRes.status === 404) {
      return NextResponse.json(
        {
          error: `GitHub asset download failed (${githubRes.status}). Check server GITHUB_TOKEN permissions.`,
        },
        { status: githubRes.status, headers: { "Cache-Control": "no-store" } }
      );
    }

    return NextResponse.json(
      { error: "Unable to download release asset from GitHub." },
      { status: 502, headers: { "Cache-Control": "no-store" } }
    );
  } catch {
    return NextResponse.json(
      { error: "Network error while requesting release asset from GitHub." },
      { status: 502, headers: { "Cache-Control": "no-store" } }
    );
  }
}
