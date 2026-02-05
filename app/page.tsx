import Link from "next/link";
import { Button } from "@/components/ui/button";
import {
  Sword,
  Shield,
  Brain,
  Cog,
  ChevronRight,
  Sparkles,
  ScrollText,
} from "lucide-react";

/* -------------------------------------------------------------------------- */
/*                                    DATA                                    */
/* -------------------------------------------------------------------------- */

const DOMAINS = [
  {
    label: "Frontend",
    icon: Sword,
    iconColor: "text-amber-400",
    glow: "rgba(251,191,36,0.22)",
  },
  {
    label: "Backend",
    icon: Shield,
    iconColor: "text-emerald-400",
    glow: "rgba(52,211,153,0.22)",
  },
  {
    label: "AI",
    icon: Brain,
    iconColor: "text-cyan-400",
    glow: "rgba(34,211,238,0.22)",
  },
  {
    label: "DevOps",
    icon: Cog,
    iconColor: "text-fuchsia-400",
    glow: "rgba(217,70,239,0.22)",
  },
];

/* -------------------------------------------------------------------------- */
/*                                   PAGE                                     */
/* -------------------------------------------------------------------------- */

export default function Home() {
  return (
    <main className="min-h-screen bg-deep-space relative">
      <div className="mx-auto max-w-6xl px-4 py-16 md:py-24">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <HeroContent />
          <SideCard />
        </div>
      </div>
    </main>
  );
}

/* -------------------------------------------------------------------------- */
/*                                 HERO LEFT                                  */
/* -------------------------------------------------------------------------- */

function HeroContent() {
  return (
    <section className="space-y-10">
      {/* Title */}
      <div className="space-y-4 animate-in-fade-up">
        <p className="font-heading text-violet-400 text-xs uppercase tracking-[0.35em]">
          Portfolio RPG
        </p>

        <h1 className="font-heading text-5xl sm:text-6xl md:text-7xl font-black leading-[0.95]">
          <span className="gradient-text neon-glow block">
            Yousra Fourati
          </span>
        </h1>

        <p className="text-lg text-muted-foreground max-w-xl">
          Full-Stack Software Engineer — Passionate about web, AI, and systems.
          I build fast, polished products with clean architecture.
        </p>
      </div>

      {/* CTA */}
      <div
        className="animate-in-fade-up opacity-0"
        style={{ animationDelay: "0.15s", animationFillMode: "forwards" }}
      >
        <Button
          asChild
          size="lg"
          className="font-heading bg-gradient-to-r from-violet-600 to-fuchsia-600
          hover:from-violet-500 hover:to-fuchsia-500 text-white font-bold
          px-8 py-6 rounded-xl shadow-[0_0_30px_rgba(139,92,246,0.35)]
          hover:shadow-[0_0_55px_rgba(139,92,246,0.45)]
          transition-all duration-300 hover:scale-[1.02]"
        >
          <Link href="/character" className="flex items-center gap-2">
            Start the adventure
            <ChevronRight className="size-5" />
          </Link>
        </Button>
      </div>

      {/* Domains */}
      <div className="grid grid-cols-2 gap-4 max-w-xl">
        {DOMAINS.map((domain, i) => (
          <DomainCard key={domain.label} {...domain} index={i} />
        ))}
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/*                              DOMAIN CARD                                   */
/* -------------------------------------------------------------------------- */

function DomainCard({
  label,
  icon: Icon,
  iconColor,
  glow,
  index,
}: {
  label: string;
  icon: React.ElementType;
  iconColor: string;
  glow: string;
  index: number;
}) {
  return (
    <div
      className="animate-in-fade-up opacity-0"
      style={{
        animationDelay: `${0.25 + index * 0.08}s`,
        animationFillMode: "forwards",
      }}
    >
      <div
        className="group rounded-2xl border border-violet-500/20
        bg-gradient-to-br from-white/[0.06] to-transparent p-5
        backdrop-blur-sm transition-all hover:-translate-y-1"
        style={{ boxShadow: `0 0 40px -10px ${glow}` }}
      >
        <div className="flex items-center gap-3">
          <div className="rounded-xl bg-white/5 p-3 ring-1 ring-white/10">
            <Icon className={`size-7 ${iconColor}`} />
          </div>
          <div>
            <span className="font-heading text-sm uppercase tracking-wider">
              {label}
            </span>
            <span className="block text-xs text-muted-foreground">
              Build • Ship • Polish
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*                                 RIGHT CARD                                 */
/* -------------------------------------------------------------------------- */

function SideCard() {
  return (
    <section
      className="animate-in-fade-up opacity-0"
      style={{ animationDelay: "0.25s", animationFillMode: "forwards" }}
    >
      <div className="cyber-card border-violet-500/25 bg-black/30 p-6">
        <AnimatedOrb />

        <div className="mt-4 rounded-xl bg-black/45 border border-white/10 px-4 py-3">
          <div className="font-heading text-sm uppercase tracking-wider">
            Quest log updated
          </div>
          <p className="text-xs text-muted-foreground mt-1">
            Explore projects, skills and the contact portal.
          </p>
        </div>

        <div className="mt-5 grid grid-cols-2 gap-3">
          <MiniLink href="/quests" label="View quests" icon={ScrollText} />
          <MiniLink href="/skills" label="Open skill tree" icon={Sparkles} />
        </div>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/*                              UI SUB COMPONENTS                             */
/* -------------------------------------------------------------------------- */

function AnimatedOrb() {
  return (
    <div className="relative flex justify-center py-10">
      <div className="relative">
        <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-violet-600/60 via-fuchsia-500/40 to-cyan-400/50 blur-2xl animate-pulse" />
        <div className="relative size-36 rounded-full border border-violet-400/40 bg-black/70 flex items-center justify-center float-subtle">
          <div className="absolute inset-3 rounded-full border border-dashed border-violet-400/40 animate-spin-slow" />
          <Sparkles className="size-10 text-violet-200" />
        </div>
      </div>
    </div>
  );
}

function MiniLink({
  href,
  label,
  icon: Icon,
}: {
  href: string;
  label: string;
  icon: React.ElementType;
}) {
  return (
    <Link
      href={href}
      className="group rounded-2xl border border-violet-500/15 bg-white/[0.03]
      px-4 py-3 backdrop-blur-sm hover:bg-violet-500/10 transition-all"
    >
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Icon className="size-4 text-violet-300" />
          <span className="font-heading text-xs uppercase tracking-wider">
            {label}
          </span>
        </div>
        <ChevronRight className="size-4 text-muted-foreground group-hover:text-violet-200" />
      </div>
    </Link>
  );
}
