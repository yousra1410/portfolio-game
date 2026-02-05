import Link from "next/link";
import { User, Shield, Zap, Globe, Sparkles, ScrollText, Mail, ChevronRight } from "lucide-react";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

function StatBox({
  label,
  value,
  icon: Icon,
}: {
  label: string;
  value: string;
  icon: React.ElementType;
}) {
  return (
    <div className="rounded-2xl border border-violet-500/15 bg-white/[0.03] p-4 backdrop-blur-sm transition-all duration-300 hover:border-violet-500/35 hover:bg-violet-500/5">
      <p className="text-[10px] uppercase text-violet-300 font-heading font-semibold flex items-center gap-2 tracking-[0.25em]">
        <Icon className="size-4 shrink-0" /> {label}
      </p>
      <p className="font-semibold text-foreground mt-1 leading-tight">{value}</p>
    </div>
  );
}

function ProgressBar({ label, progress }: { label: string; progress: number }) {
  return (
    <div className="space-y-2">
      <div className="flex justify-between text-xs uppercase font-heading font-medium">
        <span className="text-muted-foreground">{label}</span>
        <span className="text-violet-400">{progress}% XP</span>
      </div>
      <div className="h-3 rounded-full bg-black/30 overflow-hidden border border-violet-500/15">
        <div
          className="h-full rounded-full bg-gradient-to-r from-violet-500 to-fuchsia-500 shadow-[0_0_12px_rgba(139,92,246,0.5)] transition-all duration-1000 ease-out"
          style={{ width: `${progress}%` }}
        />
      </div>
    </div>
  );
}

export default function Character() {
  return (
    <div className="min-h-screen bg-grid py-16 px-4">
      <div className="mx-auto max-w-6xl">
        <Card className="w-full cyber-card border-violet-500/25 bg-black/35 overflow-hidden animate-in-scale">
          <div className="grid gap-10 p-8 md:p-12 lg:grid-cols-[340px_1fr]">
            <div className="flex flex-col items-center gap-6">
            <div className="relative">
              <div className="absolute -inset-1 rounded-2xl bg-gradient-to-br from-violet-500/50 to-fuchsia-500/30 blur-lg opacity-60" />
              
              
            </div>
              

              <div className="w-full flex items-center justify-center">
                {/* Animated sticker instead of GIF */}
                <div className="relative inline-flex items-center justify-center mt-2">
                  <div className="absolute inset-0 rounded-2xl bg-gradient-to-tr from-violet-600/60 via-fuchsia-500/40 to-cyan-400/50 blur-2xl opacity-70 animate-pulse" />
                  <div className="relative size-28 sm:size-32 rounded-2xl border border-violet-400/40 bg-black/80 flex items-center justify-center float-subtle">
                    <div className="absolute inset-3 rounded-2xl border border-dashed border-violet-400/45 animate-[spin_18s_linear_infinite]" />
                    <User className="size-10 text-violet-100" />
                  </div>
                </div>
              </div>
            </div>

            <div className="space-y-10 min-w-0">
            <CardHeader className="p-0">
              <h1 className="font-heading text-3xl md:text-4xl font-black uppercase text-white gradient-text tracking-tight">
                Yousra Fourati
              </h1>
              <p className="text-muted-foreground mt-3 max-w-2xl leading-relaxed">
                I craft modern web apps with strong UX, clean architecture, and automation. Think of this portfolio as an RPG menu: skills, quests, and a fast way to reach the guild master.
              </p>
            </CardHeader>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <StatBox label="Class" value="Software Engineer" icon={Shield} />
              <StatBox label="Guild" value="ESPRIT" icon={Globe} />
              <StatBox label="Specialty" value="Full-Stack & AI" icon={Zap} />
            </div>

            <CardContent className="p-0 pt-2 space-y-6">
              <h3 className="font-heading text-violet-400 font-bold uppercase text-sm tracking-widest border-b border-violet-500/30 pb-2">
                Language mastery
              </h3>
              <ProgressBar label="French" progress={100} />
              <ProgressBar label="English" progress={75} />
            </CardContent>

            <div className="grid gap-4 md:grid-cols-2">
              <Link
                href="/skills"
                className="group rounded-2xl border border-violet-500/15 bg-white/[0.03] p-5 backdrop-blur-sm hover:bg-violet-500/10 hover:border-violet-500/35 transition-all"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Sparkles className="size-5 text-violet-300" />
                    <span className="font-heading text-xs uppercase tracking-widest text-foreground">
                      Open skill tree
                    </span>
                  </div>
                  <ChevronRight className="size-5 text-muted-foreground group-hover:text-violet-200 transition-colors" />
                </div>
                <p className="text-sm text-muted-foreground mt-3 leading-relaxed">
                  Explore my stack and areas of expertise.
                </p>
              </Link>
              <Link
                href="/quests"
                className="group rounded-2xl border border-violet-500/15 bg-white/[0.03] p-5 backdrop-blur-sm hover:bg-violet-500/10 hover:border-violet-500/35 transition-all"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <ScrollText className="size-5 text-violet-300" />
                    <span className="font-heading text-xs uppercase tracking-widest text-foreground">
                      View quests
                    </span>
                  </div>
                  <ChevronRight className="size-5 text-muted-foreground group-hover:text-violet-200 transition-colors" />
                </div>
                <p className="text-sm text-muted-foreground mt-3 leading-relaxed">
                  Projects shipped in production with real impact.
                </p>
              </Link>
            </div>
          </div>
          </div>
        </Card>
      </div>
    </div>
  );
}
