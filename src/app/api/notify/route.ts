import { NextRequest, NextResponse } from "next/server";
import { promises as fs } from "fs";
import path from "path";

const DATA_DIR = path.join(process.cwd(), "data");
const DATA_FILE = path.join(DATA_DIR, "notify-subscribers.json");

type Subscriber = {
  email: string;
  slug: string;
  submittedAt: string;
};

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    const email = String(body.email ?? "").trim().toLowerCase();
    const slug = String(body.slug ?? "").trim();

    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json({ ok: false, error: "invalid_email" }, { status: 400 });
    }
    if (!slug) {
      return NextResponse.json({ ok: false, error: "missing_slug" }, { status: 400 });
    }

    const record: Subscriber = {
      email,
      slug,
      submittedAt: new Date().toISOString(),
    };

    await fs.mkdir(DATA_DIR, { recursive: true });

    let subscribers: Subscriber[] = [];
    try {
      const raw = await fs.readFile(DATA_FILE, "utf-8");
      subscribers = JSON.parse(raw);
    } catch {
      // file doesn't exist yet — start empty
    }

    const alreadySubscribed = subscribers.some(
      (s) => s.email === email && s.slug === slug,
    );
    if (!alreadySubscribed) {
      subscribers.push(record);
      await fs.writeFile(DATA_FILE, JSON.stringify(subscribers, null, 2), "utf-8");
    }

    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ ok: false, error: "server_error" }, { status: 500 });
  }
}
