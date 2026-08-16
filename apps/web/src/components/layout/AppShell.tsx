import type { ReactNode } from "react";
import { NavLink } from "react-router-dom";
import { motion } from "motion/react";
import { Home, MessageCircle, Trophy, User } from "lucide-react";

const NAV = [
  { to: "/", label: "Beranda", icon: Home },
  { to: "/sobat", label: "Sobat", icon: MessageCircle },
  { to: "/mastery", label: "Mastery", icon: Trophy },
  { to: "/profil", label: "Profil", icon: User },
];

export function AppShell({
  children,
  title,
  right,
}: {
  children: ReactNode;
  title?: string;
  right?: ReactNode;
}) {
  return (
    <div className="mx-auto flex min-h-dvh max-w-md flex-col bg-paper">
      <header className="sticky top-0 z-10 flex items-center justify-between border-b border-line bg-paper/95 px-4 py-3 backdrop-blur">
        <h1 className="font-ui text-lg font-extrabold">{title ?? "haloguru"}</h1>
        {right}
      </header>

      <main className="flex-1 px-4 pb-24 pt-4">{children}</main>

      <nav className="fixed inset-x-0 bottom-0 z-10 mx-auto max-w-md border-t border-line bg-paper">
        <div className="grid grid-cols-4">
          {NAV.map(({ to, label, icon: Icon }) => (
            <NavLink
              key={to}
              to={to}
              end={to === "/"}
              className="relative flex flex-col items-center gap-0.5 py-2 text-[11px] font-semibold text-ink-soft"
            >
              {({ isActive }) => (
                <>
                  {isActive && (
                    <motion.span
                      layoutId="nav-underline"
                      className="absolute top-0 h-0.5 w-8 rounded-full bg-accent"
                    />
                  )}
                  <Icon size={20} className={isActive ? "text-accent" : ""} />
                  <span className={isActive ? "text-accent" : ""}>{label}</span>
                </>
              )}
            </NavLink>
          ))}
        </div>
      </nav>
    </div>
  );
}
