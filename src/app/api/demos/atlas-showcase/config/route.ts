import { NextResponse, type NextRequest } from "next/server";

export const runtime = "nodejs";

export async function POST(request: NextRequest) {
  if (process.env.NODE_ENV === "production") {
    return NextResponse.json({ ok: false, error: "Config editing is disabled in production." }, { status: 403 });
  }

  try {
    const payload = await request.json();
    const {
      applyAtlasComponentConfigUpdate,
      applyAtlasComponentConfigUpdates,
      saveAtlasComponentConfigVersion,
    } = await import("@/lib/atlas-showcase-config-writer");

    if (payload?.action === "save-version") {
      const version = saveAtlasComponentConfigVersion();
      return NextResponse.json({ ok: true, version });
    }

    if (Array.isArray(payload?.updates)) {
      const updates = applyAtlasComponentConfigUpdates(payload.updates);
      return NextResponse.json({ ok: true, updates });
    }

    const update = applyAtlasComponentConfigUpdate(payload);
    return NextResponse.json({ ok: true, update });
  } catch (error) {
    return NextResponse.json(
      {
        ok: false,
        error: error instanceof Error ? error.message : "Invalid config update.",
      },
      { status: 400 }
    );
  }
}
