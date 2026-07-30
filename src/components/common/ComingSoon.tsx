import { Link } from "react-router-dom";
import { ArrowLeft, Hammer } from "lucide-react";
import { ROUTES } from "@/constants/routes";

interface ComingSoonProps {
  title: string;
  phase: string;
}

/**
 * Placeholder for routes wired into navigation in Phase 1 but implemented
 * in a later phase, per the project's phased build plan. Keeps every nav
 * link functional instead of 404-ing.
 */
export function ComingSoon({ title, phase }: ComingSoonProps) {
  return (
    <div className="mx-auto flex min-h-[70vh] max-w-xl flex-col items-center justify-center px-6 text-center">
      <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[rgb(var(--bg-muted))] text-[rgb(var(--accent-violet))]">
        <Hammer size={24} aria-hidden="true" />
      </div>
      <h1 className="mt-5 font-display text-2xl font-semibold">{title}</h1>
      <p className="mt-2 text-sm text-[rgb(var(--text-secondary))]">
        This section is being built in {phase} of PathPilot's development
        plan. The navigation and layout are ready now so the full experience
        can drop in without reshaping the app.
      </p>
      <Link
        to={ROUTES.home}
        className="mt-6 inline-flex items-center gap-2 rounded-pill border border-[rgb(var(--border-subtle))] px-4 py-2 text-sm font-semibold text-[rgb(var(--text-primary))] transition hover:border-[rgb(var(--accent-indigo))] hover:text-[rgb(var(--accent-indigo))]"
      >
        <ArrowLeft size={15} aria-hidden="true" />
        Back to homepage
      </Link>
    </div>
  );
}
