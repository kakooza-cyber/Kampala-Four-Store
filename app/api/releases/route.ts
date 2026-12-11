import { NextRequest, NextResponse } from "next/server";
import {
  fetchKampalaFourReleases,
  runReleasesDiagnostic,
} from "@/lib/github-releases";

export const dynamic = "force-dynamic";

export async function GET(request: NextRequest) {
  const bypassCache = request.nextUrl.searchParams.get("refresh") === "1";
  const includeDiagnostic =
    request.nextUrl.searchParams.get("diagnostic") === "1";

  const result = await fetchKampalaFourReleases({ bypassCache });
  const shouldNoStore = bypassCache || result.status === "error";

  const payload =
    includeDiagnostic || result.status === "error"
      ? {
          ...result,
          diagnostic: await runReleasesDiagnostic(),
        }
      : result;

  return NextResponse.json(payload, {
    status: 200,
    headers: {
      "Cache-Control": shouldNoStore
        ? "no-store"
        : "public, s-maxage=180, stale-while-revalidate=300",
    },
  });
}
