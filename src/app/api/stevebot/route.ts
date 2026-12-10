import { NextResponse } from "next/server";

// Server-side proxy to the "Steve Bot API" n8n workflow.
// The n8n webhook is protected by Header Auth, so the header value must never
// reach the browser. The page posts here, and this route adds the secret.
//
// Env (set in .env.local and in Vercel project settings):
//   N8N_STEVEBOT_WEBHOOK_URL   e.g. https://identient.app.n8n.cloud/webhook/stevebotapi
//   N8N_STEVEBOT_AUTH_HEADER   header name from the n8n "Header Auth account" credential
//   N8N_STEVEBOT_AUTH_VALUE    header value from that credential

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const MAX_MESSAGE_CHARS = 2000;
const UPSTREAM_TIMEOUT_MS = 60_000;

type ChatRequest = { message?: unknown; sessionId?: unknown };

export async function POST(req: Request) {
  const url = process.env.N8N_STEVEBOT_WEBHOOK_URL;
  const headerName = process.env.N8N_STEVEBOT_AUTH_HEADER;
  const headerValue = process.env.N8N_STEVEBOT_AUTH_VALUE;

  if (!url || !headerName || !headerValue) {
    return NextResponse.json(
      { error: "Steve Bot is not configured yet." },
      { status: 503 },
    );
  }

  let body: ChatRequest;
  try {
    body = (await req.json()) as ChatRequest;
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  const message = typeof body.message === "string" ? body.message.trim() : "";
  if (!message) {
    return NextResponse.json({ error: "Please type a question." }, { status: 400 });
  }
  if (message.length > MAX_MESSAGE_CHARS) {
    return NextResponse.json(
      { error: `Please keep questions under ${MAX_MESSAGE_CHARS} characters.` },
      { status: 400 },
    );
  }
  const sessionId =
    typeof body.sessionId === "string" && /^[\w-]{8,64}$/.test(body.sessionId)
      ? body.sessionId
      : undefined;

  try {
    const upstream = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json", [headerName]: headerValue },
      // The workflow reads `body.message`; sessionId is sent for chat memory.
      body: JSON.stringify({ message, sessionId, source: "stevetout.com" }),
      signal: AbortSignal.timeout(UPSTREAM_TIMEOUT_MS),
      cache: "no-store",
    });

    if (!upstream.ok) {
      console.error("Steve Bot upstream error", upstream.status);
      return NextResponse.json(
        { error: "Steve Bot is unavailable right now. Please try again shortly." },
        { status: 502 },
      );
    }

    const data = (await upstream.json().catch(() => null)) as
      | { response?: string; output?: string; text?: string }
      | Array<{ response?: string }>
      | null;
    const item = Array.isArray(data) ? data[0] : data;
    const reply = item?.response ?? (item as { output?: string })?.output ?? (item as { text?: string })?.text;

    if (!reply) {
      return NextResponse.json(
        { error: "Steve Bot did not return an answer. Please try again." },
        { status: 502 },
      );
    }
    return NextResponse.json({ reply });
  } catch (err) {
    const timedOut = err instanceof Error && err.name === "TimeoutError";
    console.error("Steve Bot request failed", timedOut ? "timeout" : err);
    return NextResponse.json(
      {
        error: timedOut
          ? "Steve Bot took too long to answer. Please try again."
          : "Could not reach Steve Bot. Please try again.",
      },
      { status: 504 },
    );
  }
}
