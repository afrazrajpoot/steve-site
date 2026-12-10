import type { Metadata } from "next";
import Link from "next/link";
import { BotIcon } from "lucide-react";
import { steveBot } from "@/content/site";
import { SteveBotChat } from "@/components/stevebot/steve-bot-chat";

export const metadata: Metadata = {
  title: "Ask Steve Bot, my AI digital twin",
  description:
    "Chat with Steve Bot, Steve Tout's AI digital twin, trained on his book, essays and podcasts about cybersecurity leadership, AI governance and identity.",
  alternates: { canonical: "/stevebot/" },
};

export default function SteveBotPage() {
  return (
    // Header is 4rem (mobile) / 5rem (lg); the page fills the rest of the viewport
    // so only the chat scrolls, never two scroll bars.
    <div className="container-site flex h-[calc(100dvh-4rem)] flex-col py-5 lg:h-[calc(100dvh-5rem)] lg:py-6">
      <div className="flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between sm:gap-6">
        <div>
          <h1 className="flex items-center gap-3 text-3xl font-semibold sm:text-4xl">
            <BotIcon className="size-7 text-link" aria-hidden="true" />
            {steveBot.heading}
          </h1>
          <p className="mt-2 max-w-2xl text-[0.98rem] text-muted-foreground">{steveBot.intro}</p>
        </div>
      </div>

      <div className="mt-4 min-h-0 flex-1 overflow-hidden rounded-lg border border-border bg-card">
        <SteveBotChat starters={steveBot.starters} />
      </div>

      <p className="mt-3 text-xs text-muted-foreground sm:text-sm">
        {steveBot.disclosure}{" "}
        <Link href="/#contact" className="text-link underline underline-offset-2">
          contact me directly
        </Link>
        .
      </p>
    </div>
  );
}
