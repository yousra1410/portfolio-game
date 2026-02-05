import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Globe, Smartphone, FlaskConical, Container } from "lucide-react";

/* -------------------------------------------------------------------------- */
/*                                    DATA                                    */
/* -------------------------------------------------------------------------- */

const skillTrees = [
  {
    title: "Web Arcane",
    icon: Globe,
    skills: ["Symfony", "Spring Boot", "Angular", "PHP", "Next.js"],
    accent: "violet",
  },
  {
    title: "Mobile Art",
    icon: Smartphone,
    skills: ["Flutter", "FlutterFlow"],
    accent: "cyan",
  },
  {
    title: "Tech Alchemy",
    icon: FlaskConical,
    skills: ["AI Integration", "IoT Systems"],
    accent: "amber",
  },
  {
    title: "DevOps Forge",
    icon: Container,
    skills: ["Docker", "Jenkins", "CI/CD"],
    accent: "fuchsia",
  },
];

const accentBorder: Record<string, string> = {
  violet: "hover:border-violet-500/50 hover:shadow-violet-500/10",
  cyan: "hover:border-cyan-500/50 hover:shadow-cyan-500/10",
  amber: "hover:border-amber-500/50 hover:shadow-amber-500/10",
  fuchsia: "hover:border-fuchsia-500/50 hover:shadow-fuchsia-500/10",
};

/* -------------------------------------------------------------------------- */
/*                                   PAGE                                     */
/* -------------------------------------------------------------------------- */

export default function Skills() {
  return (
    <section className="min-h-screen bg-grid py-16 px-4">
      <div className="mx-auto max-w-6xl space-y-20">

        {/* ============================ HERO ============================ */}
        <header className="text-center space-y-4">
          <h1 className="font-heading text-4xl md:text-5xl font-black uppercase gradient-text">
            Skill Tree
          </h1>
          <p className="mx-auto max-w-xl text-muted-foreground">
            Skills unlocked through quests, projects and real-world shipping.
          </p>
        </header>

        {/* ======================= BUILD PHILOSOPHY ======================= */}
        <div className="grid gap-6 md:grid-cols-3">
          <div className="md:col-span-2 cyber-card border-violet-500/20 bg-black/30 p-7">
            <p className="font-heading text-xs uppercase tracking-[0.35em] text-violet-300/90">
              Build kit
            </p>
            <h2 className="mt-3 font-heading text-2xl md:text-3xl font-black text-white">
              Focused on <span className="gradient-text">delivery</span> &{" "}
              <span className="gradient-text">polish</span>
            </h2>
            <p className="mt-3 max-w-2xl text-muted-foreground leading-relaxed">
              Strong architecture, CI/CD pipelines, and UX details that make
              interfaces feel smooth and premium.
            </p>
          </div>

          {/* Visual / Animated element */}
          <div className="cyber-card border-violet-500/20 bg-black/30 flex items-center justify-center">
            <Globe className="size-14 text-violet-300 animate-pulse" />
          </div>
        </div>

        {/* =========================== SKILL TREES ========================= */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {skillTrees.map((tree, i) => {
            const Icon = tree.icon;

            return (
              <Card
                key={tree.title}
                className={`group relative cyber-card border-violet-500/15 bg-black/30
                transition-all duration-300 hover:-translate-y-2 hover:shadow-xl
                ${accentBorder[tree.accent]}`}
                style={{ animationDelay: `${i * 0.1}s` }}
              >
                {/* Badge */}
                <div className="absolute top-0 right-0 px-3 py-1.5 text-[10px]
                  font-mono uppercase tracking-wider bg-violet-950/30
                  text-violet-500/80 rounded-bl-lg rounded-tr-lg
                  border-b border-l border-violet-500/20">
                  Passive
                </div>

                <CardHeader className="pb-3">
                  <div className="flex items-center gap-3">
                    <div className="rounded-lg bg-violet-500/10 p-2 ring-1 ring-violet-500/20">
                      <Icon className="size-5 text-violet-400" />
                    </div>
                    <h3 className="font-heading text-lg font-bold text-white">
                      {tree.title}
                    </h3>
                  </div>
                </CardHeader>

                <CardContent className="flex flex-wrap gap-2">
                  {tree.skills.map((skill) => (
                    <span
                      key={skill}
                      className="text-xs font-medium bg-white/5
                      border border-violet-500/20 text-violet-100
                      px-3 py-1.5 rounded-xl
                      group-hover:bg-violet-500/20
                      group-hover:border-violet-400/50
                      transition-colors"
                    >
                      {skill}
                    </span>
                  ))}
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
