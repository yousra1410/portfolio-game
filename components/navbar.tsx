"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, User, Sparkles, ScrollText, Mail } from "lucide-react";
import { cn } from "@/lib/utils";

const links = [
  { href: "/", label: "Home", icon: Home },
  { href: "/character", label: "Character", icon: User },
  { href: "/skills", label: "Skills", icon: Sparkles },
  { href: "/quests", label: "Quests", icon: ScrollText },
  { href: "/contact", label: "Contact", icon: Mail },
];

export default function Navbar() {
  const pathname = usePathname();

  return (
    <nav className="sticky top-0 z-50 border-b border-violet-500/10 bg-background/90 backdrop-blur-xl shadow-[0_1px_0_0_rgba(139,92,246,0.05)]">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-3">
        <Link
          href="/"
          className="font-heading text-lg font-bold tracking-tight text-white hover:text-violet-300 transition-colors hidden sm:block"
        >
          YF
        </Link>
        <div className="flex items-center gap-1">
          {links.map(({ href, label, icon: Icon }) => {
            const isActive =
              pathname === href || (href !== "/" && pathname.startsWith(href));
            return (
              <Link
                key={href}
                href={href}
                className={cn(
                  "flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-medium transition-all duration-200",
                  isActive
                    ? "bg-violet-500/20 text-violet-300 shadow-[inset_0_0_0_1px_rgba(139,92,246,0.3)]"
                    : "text-muted-foreground hover:bg-violet-500/10 hover:text-violet-200"
                )}
              >
                <Icon className="size-4 shrink-0" />
                <span className="hidden sm:inline">{label}</span>
              </Link>
            );
          })}
        </div>
        <div className="w-10 hidden sm:block" />
      </div>
    </nav>
  );
}
