import { Card, CardContent } from "@/components/ui/card";
import { Trophy, MapPin } from "lucide-react";

const projects = [
  {
    id: "01",
    name: "Smart Meet",
    role: "Lead Developer",
    desc: "AI integration for data analysis and meeting optimization.",
    tags: ["AI", "Web"],
  },
  {
    id: "02",
    name: "Tile Project",
    role: "Web Architect",
    desc: "Custom WooCommerce plugin for online tile sales.",
    tags: ["PHP", "WooCommerce"],
  },
  {
    id: "03",
    name: "IoT Monitoring",
    role: "IoT Engineer",
    desc: "Real-time monitoring system for UPS and equipment.",
    tags: ["IoT", "Monitoring"],
  },
];

export default function Quests() {
  return (
    <div className="min-h-screen bg-grid py-16 px-4">
      <div className="max-w-3xl mx-auto">
        <div className="grid gap-6 mb-12 md:grid-cols-[1fr_220px] items-center">
          <div className="flex items-center gap-4">
            <div className="rounded-2xl bg-amber-500/10 p-3 ring-1 ring-amber-500/20">
              <Trophy className="size-8 text-amber-400" />
            </div>
            <div>
              <h2 className="font-heading text-3xl md:text-4xl font-black uppercase gradient-text">
                Completed quests
              </h2>
              <p className="text-muted-foreground mt-1 text-sm">
                Projects delivered and deployed to production
              </p>
            </div>
          </div>

          <div className="cyber-card border-violet-500/15 bg-black/30 flex items-center justify-center py-6">
            {/* Animated sticker instead of GIF */}
            <div className="relative inline-flex items-center justify-center">
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-tr from-violet-600/60 via-fuchsia-500/40 to-cyan-400/50 blur-2xl opacity-70 animate-pulse" />
              <div className="relative size-24 sm:size-28 rounded-2xl border border-violet-400/40 bg-black/80 flex items-center justify-center float-subtle">
                <div className="absolute inset-3 rounded-2xl border border-dashed border-violet-400/45 animate-[spin_20s_linear_infinite]" />
                <Trophy className="size-9 text-amber-300" />
              </div>
            </div>
          </div>
        </div>

        <div className="relative pl-6">
          <div className="absolute left-2 top-0 bottom-0 w-px bg-gradient-to-b from-violet-500/40 via-violet-500/10 to-transparent" />
          <div className="space-y-6">
            {projects.map((p) => (
              <div key={p.id} className="relative">
                <div className="absolute left-[-2px] top-8 size-3 rounded-full bg-violet-400 shadow-[0_0_18px_rgba(139,92,246,0.6)]" />
                <Card className="group cyber-card border-violet-500/15 bg-black/30 hover:border-violet-500/35 transition-all duration-300 hover:shadow-[0_0_35px_-12px_rgba(139,92,246,0.35)]">
                  <CardContent className="p-6 md:p-8">
                    <div className="flex gap-6 md:gap-8 items-start">
                      <span className="font-heading text-4xl md:text-5xl font-black text-violet-900/70 group-hover:text-violet-500 transition-colors shrink-0 leading-none">
                        {p.id}
                      </span>
                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-center gap-2 mb-2">
                          <h4 className="font-heading text-xl font-bold text-violet-200 uppercase tracking-tight">
                            {p.name}
                          </h4>
                          {p.tags.map((tag) => (
                            <span
                              key={tag}
                              className="text-[10px] uppercase font-medium px-2.5 py-1 rounded-xl bg-violet-500/15 text-violet-300 border border-violet-500/20"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                        <p className="text-xs md:text-sm text-muted-foreground font-mono uppercase tracking-wider flex items-center gap-1.5">
                          <MapPin className="size-3.5" />
                          {p.role}
                        </p>
                        <p className="mt-4 text-foreground/90 leading-relaxed">
                          &quot;{p.desc}&quot;
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
