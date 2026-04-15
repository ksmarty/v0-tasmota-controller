import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export const runtime = "nodejs";

export async function GET(request: NextRequest) {
  const ip = request.nextUrl.searchParams.get("ip");
  const cmd = request.nextUrl.searchParams.get("cmd");

  if (!ip || !cmd) {
    return NextResponse.json(
      { error: "Missing ip or cmd query parameter" },
      { status: 400 },
    );
  }

  try {
    const response = await fetch(
      `http://${ip}/cm?cmnd=${encodeURIComponent(cmd)}`,
      {
        method: "GET",
      },
    );

    const body = await response.text();
    const contentType =
      response.headers.get("content-type") ?? "application/json";

    return new Response(body, {
      status: response.status,
      headers: { "Content-Type": contentType },
    });
  } catch (error) {
    return NextResponse.json(
      { error: `Failed to reach device at ${ip}`, details: String(error) },
      { status: 502 },
    );
  }
}
