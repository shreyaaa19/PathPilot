import { NavLink } from "react-router-dom";
import { Home, Compass, ClipboardList, GitCompare, LayoutDashboard } from "lucide-react";
import { ROUTES } from "@/constants/routes";

const ITEMS = [
  { label: "Home", to: ROUTES.home, icon: Home },
  { label: "Careers", to: ROUTES.careers, icon: Compass },
  { label: "Assess", to: ROUTES.onboarding, icon: ClipboardList },
  { label: "Compare", to: ROUTES.compare, icon: GitCompare },
  { label: "Dashboard", to: ROUTES.dashboard, icon: LayoutDashboard },
];

export function MobileBottomNavigation() {
  return (
    <nav
      aria-label="Bottom navigation"
      className="glass fixed inset-x-0 bottom-0 z-40 flex items-center justify-around border-t border-[rgb(var(--border-subtle))] px-2 py-2 sm:hidden"
      style={{ paddingBottom: "max(0.5rem, env(safe-area-inset-bottom))" }}
    >
      {ITEMS.map(({ label, to, icon: Icon }) => (
        <NavLink
          key={to}
          to={to}
          className={({ isActive }) =>
            `flex flex-col items-center gap-0.5 rounded-md px-3 py-1.5 text-[10px] font-medium ${
              isActive
                ? "text-[rgb(var(--accent-indigo))]"
                : "text-[rgb(var(--text-muted))]"
            }`
          }
        >
          <Icon size={19} aria-hidden="true" />
          {label}
        </NavLink>
      ))}
    </nav>
  );
}
