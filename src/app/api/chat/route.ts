import { NextRequest, NextResponse } from "next/server";
import { sendMessage } from "@/lib/anthropic";
import { chatRequestSchema, truncateHistory } from "@/lib/validation";
import { rateLimit, getClientKey } from "@/lib/rateLimit";
import { lookupExample } from "@/lib/cache";

export async function POST(req: NextRequest) {
  const clientKey = getClientKey(req);
  const limit = rateLimit(`chat:${clientKey}`, 30, 60_000);
  if (!limit.allowed) {
    return NextResponse.json(
      { error: "Too many requests. Please slow down and try again shortly." },
      { status: 429, headers: { "Retry-After": Math.ceil((limit.resetAt - Date.now()) / 1000).toString() } }
    );
  }

  try {
    const body = await req.json();
    const parsed = chatRequestSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: "Invalid request", details: parsed.error.flatten() },
        { status: 400 }
      );
    }

    const { messages, webSearch, model } = parsed.data;
    const example = lookupExample(messages, model, webSearch);
    if (example !== null) {
      return NextResponse.json({ content: example, cached: true, source: "example" });
    }

    const truncated = truncateHistory(messages);
    const content = await sendMessage({ messages: truncated, webSearch, model });

    return NextResponse.json({ content });
  } catch {
    console.error("[chat/route] Chat request failed");
    return NextResponse.json({ error: "Something went wrong. Please try again." }, { status: 500 });
  }
}
