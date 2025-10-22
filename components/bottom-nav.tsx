"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

const items = [
  { href: "/journal", label: "Journal", icon: "✍️" },
  { href: "/progression", label: "Progrès", icon: "📊" },
  { href: "/conseils", label: "Nos conseils", icon: "💡" },
];

export function BottomNav({ embedded = false }: { embedded?: boolean }) {
  const pathname = usePathname();
  const positioning = embedded
    ? "sticky bottom-3 left-0 right-0 mx-auto max-w-full px-3"
    : "fixed bottom-4 left-0 right-0 mx-auto max-w-xl px-4";
  
  return (
    <nav className={`${positioning} z-40`}>
      <div className="card py-2 px-3 flex justify-around items-center backdrop-blur-xl bg-white/80 dark:bg-slate-800/80 border border-white/40 dark:border-slate-700 shadow-soft">
        {items.map((it) => {
          const active = pathname.startsWith(it.href);
          return (
            <Link
              key={it.href}
              href={it.href}
              className={`flex flex-col items-center gap-1 px-3 py-2 rounded-xl transition-all duration-300 ${
                active 
                  ? "bg-blue-500 text-white shadow-lg scale-105 shadow-blue-500/25" 
                  : "hover:bg-white/70 dark:hover:bg-slate-700/70 active:scale-95"
              }`}
            >
              <span className="text-lg leading-none">{it.icon}</span>
              <span className="text-xs font-medium">{it.label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}


