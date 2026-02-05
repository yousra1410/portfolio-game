import Link from "next/link";
import { Github, Linkedin, Mail } from "lucide-react";

const footerLinks: { href: string; label: string; icon: typeof Mail; external?: boolean }[] = [
  { href: "/contact", label: "Contact", icon: Mail },
  { href: "https://github.com/yousra1410", label: "GitHub", icon: Github, external: true },
  { href: "https://www.linkedin.com/in/yousra-fourati-5a5b58207/", label: "LinkedIn", icon: Linkedin, external: true },
];

export default function Footer() {
  return (
    <footer className="mt-auto border-t border-violet-500/10 bg-gradient-to-b from-transparent to-black/20 backdrop-blur-sm">
      <div className="mx-auto max-w-5xl px-4 py-8 flex flex-col sm:flex-row items-center justify-between gap-6">
        <p className="font-heading text-muted-foreground text-xs uppercase tracking-widest">
          © {new Date().getFullYear()} Yousra Fourati · Portfolio RPG
        </p>
        <nav className="flex items-center gap-8">
          {footerLinks.map(({ href, label, icon: Icon, external }) =>
            external ? (
              <a
                key={href}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-muted-foreground hover:text-violet-400 transition-colors text-sm font-medium"
              >
                <Icon className="size-4" />
                {label}
              </a>
            ) : (
              <Link
                key={href}
                href={href}
                className="flex items-center gap-2 text-muted-foreground hover:text-violet-400 transition-colors text-sm font-medium"
              >
                <Icon className="size-4" />
                {label}
              </Link>
            )
          )}
        </nav>
      </div>
    </footer>
  );
}
