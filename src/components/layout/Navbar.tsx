import { useEffect, useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { Menu, X, Compass } from "lucide-react";
import { ThemeToggle } from "@/components/common/ThemeToggle";
import { ROUTES } from "@/constants/routes";

const NAV_LINKS = [
  { label: "Explore Careers", to: ROUTES.careers },
  { label: "Explore Courses", to: ROUTES.courses },
  { label: "Assessments", to: ROUTES.onboarding },
  { label: "Compare", to: ROUTES.compare },
  { label: "Resources", to: ROUTES.exams },
  { label: "About", to: ROUTES.about },
];

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [window.location.pathname]);

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "glass shadow-soft"
          : "border-b border-transparent bg-[rgb(var(--bg-canvas))]"
      }`}
    >
      <nav
        aria-label="Primary"
        className="mx-auto flex max-w-7xl items-center justify-between px-5 py-3.5 sm:px-8"
      >
        <Link
          to={ROUTES.home}
          className="flex items-center gap-2 font-display text-lg font-semibold tracking-tight text-[rgb(var(--text-primary))]"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-500 via-violet-600 to-teal-500 text-white shadow-glow">
            <Compass size={17} aria-hidden="true" />
          </span>
          PathPilot
        </Link>

        <ul className="hidden items-center gap-1 lg:flex">
          {NAV_LINKS.map((link) => (
            <li key={link.to}>
              <NavLink
                to={link.to}
                className={({ isActive }) =>
                  `rounded-pill px-3.5 py-2 text-sm font-medium transition ${
                    isActive
                      ? "bg-[rgb(var(--bg-muted))] text-[rgb(var(--accent-indigo))]"
                      : "text-[rgb(var(--text-secondary))] hover:bg-[rgb(var(--bg-muted))] hover:text-[rgb(var(--text-primary))]"
                  }`
                }
              >
                {link.label}
              </NavLink>
            </li>
          ))}
        </ul>

        <div className="hidden items-center gap-2 lg:flex">
          <ThemeToggle />
          <Link
            to={ROUTES.signIn}
            className="rounded-pill px-4 py-2 text-sm font-semibold text-[rgb(var(--text-secondary))] transition hover:text-[rgb(var(--text-primary))]"
          >
            Sign In
          </Link>
          <Link
            to={ROUTES.onboarding}
            className="rounded-pill bg-indigo-600 px-4 py-2 text-sm font-semibold text-white shadow-soft transition hover:bg-indigo-700"
          >
            Start Assessment
          </Link>
        </div>

        <div className="flex items-center gap-2 lg:hidden">
          <ThemeToggle />
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            className="flex h-9 w-9 items-center justify-center rounded-full border border-[rgb(var(--border-subtle))] text-[rgb(var(--text-primary))]"
          >
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </nav>

      {open && (
        <div
          id="mobile-menu"
          className="glass border-t border-[rgb(var(--border-subtle))] px-5 pb-6 pt-2 lg:hidden"
        >
          <ul className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <li key={link.to}>
                <NavLink
                  to={link.to}
                  className={({ isActive }) =>
                    `block rounded-md px-3 py-2.5 text-sm font-medium ${
                      isActive
                        ? "bg-[rgb(var(--bg-muted))] text-[rgb(var(--accent-indigo))]"
                        : "text-[rgb(var(--text-secondary))]"
                    }`
                  }
                >
                  {link.label}
                </NavLink>
              </li>
            ))}
          </ul>
          <div className="mt-4 flex flex-col gap-2">
            <Link
              to={ROUTES.signIn}
              className="rounded-pill border border-[rgb(var(--border-subtle))] px-4 py-2.5 text-center text-sm font-semibold text-[rgb(var(--text-primary))]"
            >
              Sign In
            </Link>
            <Link
              to={ROUTES.onboarding}
              className="rounded-pill bg-indigo-600 px-4 py-2.5 text-center text-sm font-semibold text-white"
            >
              Start Assessment
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
