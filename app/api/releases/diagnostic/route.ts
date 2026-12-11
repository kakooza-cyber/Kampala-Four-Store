import { NextResponse } from "next/server";
import { runReleasesDiagnostic } from "@/lib/github-releases";

export const dynamic = "force-dynamic";

export async function GET() {
  const diagnostic = await runReleasesDiagnostic();

  return NextResponse.json(diagnostic, {
    status: 200,
    headers: {
      "Cache-Control": "no-store",
    },
  });
}
