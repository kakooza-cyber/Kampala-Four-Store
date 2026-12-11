import { NextRequest, NextResponse } from "next/server";
import { fetchKampalaFourReleases } from "@/lib/github-releases";

export const dynamic = "force-dynamic";

export async function GET(request: NextRequest) {
  const bypassCache = request.nextUrl.searchParams.get("refresh") === "1";
  const result = await fetchKampalaFourReleases({ bypassCache });

  const shouldNoStore = bypassCache || result.status === "error";

  return NextResponse.json(result, {
    status: 200,
    headers: {
      "Cache-Control": shouldNoStore
        ? "no-store"
        : "public, s-maxage=180, stale-while-revalidate=300",
    },
  });
}
