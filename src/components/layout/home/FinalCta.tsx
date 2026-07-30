import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { ROUTES } from "@/constants/routes";

export function FinalCta() {
  return (
    <section className="mx-auto max-w-7xl px-5 pb-20 sm:px-8">
      <div className="relative overflow-hidden rounded-xl bg-gradient-to-br from-indigo-600 via-violet-700 to-teal-600 px-8 py-14 text-center text-white sm:px-16">
        <h2 className="font-display text-3xl font-semibold tracking-tight sm:text-4xl">
          Your path is out there. Let's find it.
        </h2>
        <p className="mx-auto mt-3 max-w-md text-sm text-white/85">
          Fifteen minutes of thoughtful questions. A lifetime of clearer decisions.
        </p>
        <Link
          to={ROUTES.onboarding}
          className="mt-7 inline-flex items-center gap-2 rounded-pill bg-white px-6 py-3.5 text-sm font-semibold text-indigo-700 shadow-soft transition hover:bg-white/90"
        >
          Start Assessment
          <ArrowRight size={16} aria-hidden="true" />
        </Link>
      </div>
    </section>
  );
}
