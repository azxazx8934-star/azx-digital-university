"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ThemeToggle } from "./Theme";
import { Icon, type IconName } from "./Icon";
import { OnlineBadge } from "./OnlineBadge";

const ITEMS: { href: string; label: string; short?: string; icon: IconName }[] = [
  { href: "/", label: "Accueil", icon: "accueil" },
  { href: "/programme", label: "Mon programme", short: "Programme", icon: "formation" },
  { href: "/cours", label: "Cours interactifs", short: "Cours", icon: "cours" },
  { href: "/formation", label: "Toutes les leçons", icon: "ressources" },
  { href: "/cursus", label: "Cursus 3 ans", short: "Cursus", icon: "cursus" },
  { href: "/carnet", label: "Carnet", icon: "carnet" },
  { href: "/ressources", label: "Liens utiles", icon: "ressources" },
  { href: "/actualites", label: "Actualités", icon: "actualites" },
  { href: "/parametres", label: "Paramètres", icon: "parametres" },
];

const MOBILE = ["/", "/programme", "/cours", "/carnet", "/parametres"];

function active(path: string, href: string) {
  return href === "/" ? path === "/" : path.startsWith(href);
}

export function Sidebar() {
  const path = usePathname();
  return (
    <aside className="sticky top-0 hidden h-dvh w-64 shrink-0 flex-col border-r border-slate-200 bg-white p-4 md:flex dark:border-slate-800 dark:bg-slate-900">
      <Link href="/" className="mb-6 flex items-center gap-3 px-2">
        <span className="grid h-10 w-10 place-items-center rounded-xl azx-logo font-bold">AZX</span>
        <span className="leading-tight">
          <span className="block text-sm font-bold tracking-wide">AZX DIGITAL</span>
          <span className="block text-xs text-slate-500">UNIVERSITY</span>
        </span>
      </Link>
      <nav className="flex flex-1 flex-col gap-1" aria-label="Navigation principale">
        {ITEMS.map((it) => (
          <Link
            key={it.href}
            href={it.href}
            aria-current={active(path, it.href) ? "page" : undefined}
            className={`flex items-center gap-3 rounded-xl px-3 py-2 text-sm transition-colors ${
              active(path, it.href)
                ? "bg-indigo-50 font-semibold text-indigo-700 dark:bg-indigo-500/15 dark:text-indigo-300"
                : "text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800"
            }`}
          >
            <Icon name={it.icon} />
            {it.label}
          </Link>
        ))}
      </nav>
      <div className="flex items-center justify-between px-2 pt-4">
        <OnlineBadge />
        <ThemeToggle />
      </div>
    </aside>
  );
}

export function MobileHeader() {
  return (
    <header className="azx-haut sticky top-0 z-20 flex items-center justify-between border-b border-slate-200 bg-white/90 px-4 py-3 backdrop-blur md:hidden dark:border-slate-800 dark:bg-slate-900/90">
      <Link href="/" className="flex items-center gap-2">
        <span className="grid h-8 w-8 place-items-center rounded-lg azx-logo text-xs font-bold">AZX</span>
        <span className="text-sm font-bold">AZX University</span>
      </Link>
      <div className="flex items-center gap-2">
        <OnlineBadge />
        <ThemeToggle />
      </div>
    </header>
  );
}

export function BottomNav() {
  const path = usePathname();
  return (
    <nav
      aria-label="Navigation principale"
      className="azx-bas fixed inset-x-0 bottom-0 z-20 grid grid-cols-5 border-t border-slate-200 bg-white/95 pb-[env(safe-area-inset-bottom)] backdrop-blur md:hidden dark:border-slate-800 dark:bg-slate-900/95"
    >
      {ITEMS.filter((i) => MOBILE.includes(i.href)).map((it) => (
        <Link
          key={it.href}
          href={it.href}
          aria-current={active(path, it.href) ? "page" : undefined}
          className={`flex flex-col items-center gap-0.5 py-2 text-[11px] ${
            active(path, it.href) ? "font-semibold text-indigo-600 dark:text-indigo-400" : "text-slate-500"
          }`}
        >
          <span><Icon name={it.icon} className="h-6 w-6" /></span>
          {it.short ?? it.label}
        </Link>
      ))}
    </nav>
  );
}
