import { NextRequest } from "next/server";
import { promises as fs } from "fs";
import path from "path";
import { POSTS } from "@/lib/blog-posts";
import { verifyTurnstile } from "@/lib/turnstile";
import {
  ApiRequestError,
  apiJson,
  fieldString,
  isEmail,
  readJsonBody,
} from "@/lib/api-security";

const DATA_DIR = path.join(process.cwd(), "data");
const DATA_FILE = path.join(DATA_DIR, "notify-subscribers.json");

type Subscriber = {
  email: string;
  slug: string;
  submittedAt: string;
};

export async function POST(request: NextRequest) {
  try {
    const body = await readJsonBody<Record<string, unknown>>(request, 8 * 1024);

    const email = fieldString(body.email, 320).toLowerCase();
    const slug = fieldString(body.slug, 120);

    if (!isEmail(email)) {
      return apiJson({ ok: false, error: "invalid_email" }, { status: 400 });
    }
    if (!POSTS.some((post) => post.slug === slug && post.comingSoon)) {
      return apiJson({ ok: false, error: "invalid_slug" }, { status: 400 });
    }

    const valid = await verifyTurnstile(body.turnstileToken as string | undefined);
    if (!valid) {
      return apiJson({ ok: false, error: "bot_detected" }, { status: 403 });
    }

    const record: Subscriber = {
      email,
      slug,
      submittedAt: new Date().toISOString(),
    };

    try {
      await fs.mkdir(DATA_DIR, { recursive: true });

      let subscribers: Subscriber[] = [];
      try {
        const raw = await fs.readFile(DATA_FILE, "utf-8");
        subscribers = JSON.parse(raw);
      } catch {
        // File does not exist yet - start empty.
      }

      const alreadySubscribed = subscribers.some(
        (s) => s.email === email && s.slug === slug
      );
      if (!alreadySubscribed) {
        subscribers.push(record);
        await fs.writeFile(DATA_FILE, JSON.stringify(subscribers, null, 2), "utf-8");
      }
    } catch (err) {
      console.error(
        "[notify] local persistence failed:",
        err instanceof Error ? err.message : String(err)
      );
    }

    return apiJson({ ok: true });
  } catch (err) {
    if (err instanceof ApiRequestError) {
      return apiJson({ ok: false, error: err.code }, { status: err.status });
    }
    return apiJson({ ok: false, error: "server_error" }, { status: 500 });
  }
}
