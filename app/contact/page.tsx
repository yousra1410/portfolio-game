"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Send, Loader2, CheckCircle2, AlertCircle, MessageCircle, ShieldCheck, Sparkles } from "lucide-react";

type SubmitStatus = "idle" | "sending" | "success" | "error";

export default function Contact() {
  const [status, setStatus] = useState<SubmitStatus>("idle");
  const [errorMessage, setErrorMessage] = useState("");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("sending");
    setErrorMessage("");

    const form = e.currentTarget;
    const payload = {
      name: (form.elements.namedItem("name") as HTMLInputElement)?.value?.trim(),
      email: (form.elements.namedItem("email") as HTMLInputElement)?.value?.trim(),
      message: (form.elements.namedItem("message") as HTMLTextAreaElement)?.value?.trim(),
    };

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = await response.json().catch(() => ({}));

      if (response.ok) {
        setStatus("success");
        form.reset();
      } else {
        setStatus("error");
        setErrorMessage(data.error || "Something went wrong. Please try again.");
      }
    } catch {
      setStatus("error");
      setErrorMessage("Network error. Please check your connection.");
    }
  }

  return (
    <div className="min-h-screen bg-deep-space py-16 md:py-24 px-4 flex items-center justify-center">
      <div className="w-full max-w-5xl">
        <div className="text-center mb-10 md:mb-12 animate-in-fade-up">
          <div className="inline-flex rounded-2xl bg-violet-500/10 p-4 ring-1 ring-violet-500/20 mb-4">
            <MessageCircle className="size-10 text-violet-400" />
          </div>
          <h1 className="font-heading text-3xl md:text-5xl font-black text-white uppercase tracking-tight gradient-text mb-2">
            Contact the Guild
          </h1>
          <p className="text-muted-foreground text-sm md:text-base">
            Smooth, fast, and secure — you&apos;ll get a reply within 24h.
          </p>
        </div>

        <Card className="cyber-card border-violet-500/25 bg-black/35 shadow-2xl shadow-violet-950/50 overflow-hidden">
          <div className="grid md:grid-cols-2">
            {/* Left panel (visual / buttery) */}
            <div className="relative p-7 md:p-10 border-b md:border-b-0 md:border-r border-violet-500/10 bg-gradient-to-b from-white/[0.06] to-transparent">
              <div className="flex items-center gap-2 text-xs text-violet-200/90 font-heading uppercase tracking-[0.35em]">
                <Sparkles className="size-4 text-violet-300" />
                Direct line
              </div>
              <h2 className="font-heading text-2xl md:text-3xl font-black text-white mt-4 leading-tight">
                Send your message to the <span className="gradient-text">Grand Master</span>
              </h2>
              

              

              {/* Animated sticker instead of GIF */}
              <div className="mt-8 flex items-center justify-center">
                <div className="relative inline-flex items-center justify-center">
                  <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-violet-600/60 via-fuchsia-500/40 to-cyan-400/50 blur-2xl opacity-70 animate-pulse" />
                  <div className="relative size-28 sm:size-32 rounded-full border border-violet-400/40 bg-black/80 flex items-center justify-center float-subtle">
                    <div className="absolute inset-3 rounded-full border border-dashed border-violet-400/45 animate-[spin_13s_linear_infinite]" />
                    <MessageCircle className="size-9 text-violet-100" />
                  </div>
                </div>
              </div>

             
            </div>

            {/* Right panel (form) */}
            <div className="p-7 md:p-10">
              <CardHeader className="p-0 pb-6">
                <CardTitle className="font-heading text-violet-200 text-lg uppercase tracking-wider">
                  Message form
                </CardTitle>
                <CardDescription className="text-muted-foreground">
                  
                </CardDescription>
              </CardHeader>

              <CardContent className="p-0">
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="space-y-2">
                    <Label htmlFor="name" className="text-muted-foreground text-xs font-heading font-semibold uppercase tracking-widest">
                      Name 
                    </Label>
                    <Input
                      id="name"
                      name="name"
                      type="text"
                      placeholder="Your name or nickname"
                      className="bg-white/[0.03] border-violet-500/15 text-foreground placeholder:text-muted-foreground focus-visible:ring-2 focus-visible:ring-violet-500/40 rounded-2xl h-12"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="email" className="text-muted-foreground text-xs font-heading font-semibold uppercase tracking-widest">
                      Email
                    </Label>
                    <Input
                      id="email"
                      name="email"
                      type="email"
                      required
                      placeholder="you@example.com"
                      className="bg-white/[0.03] border-violet-500/15 text-foreground placeholder:text-muted-foreground focus-visible:ring-2 focus-visible:ring-violet-500/40 rounded-2xl h-12"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="message" className="text-muted-foreground text-xs font-heading font-semibold uppercase tracking-widest">
                      Message
                    </Label>
                    <Textarea
                      id="message"
                      name="message"
                      required
                      placeholder="Tell me what you want to build…"
                      rows={6}
                      className="bg-white/[0.03] border-violet-500/15 text-foreground placeholder:text-muted-foreground focus-visible:ring-2 focus-visible:ring-violet-500/40 rounded-2xl resize-none"
                    />
                  </div>

                  <Button
                    type="submit"
                    disabled={status === "sending"}
                    className="w-full font-heading bg-gradient-to-r from-violet-600 to-fuchsia-600 hover:from-violet-500 hover:to-fuchsia-500 text-white font-bold py-6 rounded-2xl shadow-[0_0_25px_rgba(139,92,246,0.28)] hover:shadow-[0_0_45px_rgba(139,92,246,0.4)] transition-all duration-300 active:scale-[0.99] uppercase tracking-wider"
                  >
                    {status === "sending" ? (
                      <>
                        <Loader2 className="size-5 animate-spin" />
                        Sending…
                      </>
                    ) : (
                      <>
                        <Send className="size-5" />
                        Send message
                      </>
                    )}
                  </Button>
                </form>

                {status === "success" && (
                  <div className="mt-5 p-4 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 flex items-center gap-3">
                    <CheckCircle2 className="size-5 text-emerald-400 shrink-0" />
                    <p className="text-emerald-200 text-sm font-medium">
                      Message received! I&apos;ll get back to you soon.
                    </p>
                  </div>
                )}
                {status === "error" && (
                  <div className="mt-5 p-4 rounded-2xl bg-amber-500/10 border border-amber-500/20 flex items-center gap-3">
                    <AlertCircle className="size-5 text-amber-400 shrink-0" />
                    <p className="text-amber-200 text-sm">{errorMessage}</p>
                  </div>
                )}
              </CardContent>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}

function InfoPill({
  icon: Icon,
  title,
  desc,
}: {
  icon: React.ElementType;
  title: string;
  desc: string;
}) {
  return (
    <div className="rounded-2xl border border-violet-500/15 bg-black/30 px-4 py-3 backdrop-blur-sm">
      <div className="flex items-start gap-3">
        <div className="mt-0.5 inline-flex rounded-xl bg-violet-500/10 p-2 ring-1 ring-violet-500/15">
          <Icon className="size-4 text-violet-300" />
        </div>
        <div className="min-w-0">
          <div className="font-heading text-xs uppercase tracking-widest text-foreground">
            {title}
          </div>
          <div className="text-xs text-muted-foreground mt-1 leading-relaxed">
            {desc}
          </div>
        </div>
      </div>
    </div>
  );
}
