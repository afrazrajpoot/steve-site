"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowUpIcon, BotIcon, RotateCcwIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type Message = { role: "user" | "bot"; text: string; error?: boolean };

const STORAGE_KEY = "stevebot-chat";
const MAX_CHARS = 2000;

function newSessionId() {
  return typeof crypto !== "undefined" && "randomUUID" in crypto
    ? crypto.randomUUID()
    : `s-${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
}

export function SteveBotChat({ starters }: { starters: readonly string[] }) {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [pending, setPending] = useState(false);
  const sessionId = useRef<string>("");
  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);

  // Restore this tab's conversation so a refresh doesn't wipe it.
  useEffect(() => {
    try {
      const saved = JSON.parse(sessionStorage.getItem(STORAGE_KEY) ?? "null");
      if (saved?.sessionId) {
        sessionId.current = saved.sessionId;
        setMessages(saved.messages ?? []);
        return;
      }
    } catch {}
    sessionId.current = newSessionId();
  }, []);

  useEffect(() => {
    if (!sessionId.current) return;
    sessionStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({ sessionId: sessionId.current, messages: messages.filter((m) => !m.error) }),
    );
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
  }, [messages, pending]);

  async function send(text: string) {
    const message = text.trim();
    if (!message || pending) return;
    setInput("");
    setMessages((m) => [...m.filter((x) => !x.error), { role: "user", text: message }]);
    setPending(true);
    try {
      const res = await fetch("/api/stevebot/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message, sessionId: sessionId.current }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data.reply) throw new Error(data.error || "Something went wrong.");
      setMessages((m) => [...m, { role: "bot", text: data.reply }]);
    } catch (err) {
      setMessages((m) => [
        ...m,
        { role: "bot", text: err instanceof Error ? err.message : "Something went wrong.", error: true },
      ]);
    } finally {
      setPending(false);
      inputRef.current?.focus();
    }
  }

  function reset() {
    sessionId.current = newSessionId();
    setMessages([]);
    setInput("");
    inputRef.current?.focus();
  }

  const empty = messages.length === 0;

  return (
    <div className="flex h-full flex-col">
      <div
        ref={scrollRef}
        className="min-h-0 flex-1 overflow-y-auto px-4 py-5 sm:px-6"
        aria-live="polite"
        aria-busy={pending}
      >
        {empty ? (
          <div className="mx-auto flex min-h-full max-w-xl flex-col items-center justify-center gap-4 py-2 text-center sm:gap-5">
            <span className="hidden size-12 items-center justify-center rounded-full bg-secondary text-secondary-foreground sm:flex">
              <BotIcon className="size-6" aria-hidden="true" />
            </span>
            <p className="font-serif text-xl text-heading sm:text-2xl">What would you like to ask me?</p>
            <div className="grid w-full gap-2 sm:grid-cols-2">
              {starters.map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => send(s)}
                  className="rounded-lg border border-border bg-background px-4 py-3 text-left text-sm text-foreground transition-colors hover:border-primary hover:bg-muted focus-visible:outline-2 focus-visible:outline-ring"
                >
                  {s}
                </button>
              ))}
            </div>
          </div>
        ) : (
          <ol className="mx-auto flex max-w-3xl flex-col gap-4">
            {messages.map((m, i) => (
              <li key={i} className={cn("flex gap-3", m.role === "user" && "justify-end")}>
                {m.role === "bot" && (
                  <span className="mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-full bg-secondary text-secondary-foreground">
                    <BotIcon className="size-4" aria-hidden="true" />
                  </span>
                )}
                <div
                  className={cn(
                    "max-w-[85%] whitespace-pre-wrap rounded-2xl px-4 py-3 text-[0.95rem] leading-relaxed",
                    m.role === "user"
                      ? "rounded-br-sm bg-primary text-primary-foreground"
                      : "rounded-tl-sm bg-muted text-foreground",
                    m.error && "border border-destructive/40 text-destructive",
                  )}
                >
                  <span className="sr-only">{m.role === "user" ? "You: " : "Steve Bot: "}</span>
                  {m.text}
                </div>
              </li>
            ))}
            {pending && (
              <li className="flex gap-3">
                <span className="mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-full bg-secondary text-secondary-foreground">
                  <BotIcon className="size-4" aria-hidden="true" />
                </span>
                <div className="flex items-center gap-1 rounded-2xl rounded-tl-sm bg-muted px-4 py-4" role="status">
                  <span className="sr-only">Steve Bot is thinking</span>
                  {[0, 150, 300].map((d) => (
                    <span
                      key={d}
                      className="size-1.5 animate-bounce rounded-full bg-muted-foreground"
                      style={{ animationDelay: `${d}ms` }}
                    />
                  ))}
                </div>
              </li>
            )}
          </ol>
        )}
      </div>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          send(input);
        }}
        className="border-t border-border bg-card p-3 sm:p-4"
      >
        <div className="mx-auto flex max-w-3xl items-end gap-2">
          {!empty && (
            <Button
              type="button"
              variant="ghost"
              size="icon"
              onClick={reset}
              disabled={pending}
              aria-label="Start a new conversation"
              title="New conversation"
            >
              <RotateCcwIcon className="size-4" />
            </Button>
          )}
          <label htmlFor="stevebot-input" className="sr-only">
            Ask Steve Bot a question
          </label>
          <textarea
            id="stevebot-input"
            ref={inputRef}
            value={input}
            onChange={(e) => setInput(e.target.value.slice(0, MAX_CHARS))}
            onKeyDown={(e) => {
              if (e.key === "Enter" && !e.shiftKey && !e.nativeEvent.isComposing) {
                e.preventDefault();
                send(input);
              }
            }}
            rows={1}
            placeholder="Ask Steve Bot a question"
            className="field-sizing-content max-h-40 min-h-11 min-w-0 flex-1 resize-none rounded-lg border border-input bg-background px-3.5 py-2.5 text-base text-foreground placeholder:text-muted-foreground focus-visible:outline-2 focus-visible:outline-ring"
          />
          <Button type="submit" size="icon" disabled={pending || !input.trim()} aria-label="Send" className="size-11">
            <ArrowUpIcon className="size-5" />
          </Button>
        </div>
      </form>
    </div>
  );
}
