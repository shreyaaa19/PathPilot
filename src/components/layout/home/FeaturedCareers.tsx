import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { FEATURED_CAREERS } from "@/data/homeContent";
import { ROUTES } from "@/constants/routes";

const DEMAND_STYLES: Record<string, string> = {
  "Strong outlook": "bg-teal-100 text-teal-700 dark:bg-teal-900/40 dark:text-teal-300",
  "Stable outlook": "bg-indigo-100 text-indigo-700 dark:bg-indigo-900/40 dark:text-indigo-300",
  "Emerging opportunity": "bg-violet-100 text-violet-700 dark:bg-violet-900/40 dark:text-violet-300",
};

export function FeaturedCareers() {
  return (
    <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8">
      <div className="max-w-xl">
        <p className="text-xs font-semibold uppercase tracking-wide text-[rgb(var(--accent-teal))]">Featured paths</p>
        <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight sm:text-4xl">
          A glimpse of what your match could look like
        </h2>
        <p className="mt-2 text-sm text-[rgb(var(--text-muted))]">
          Example matches shown below use sample profile data — your own results appear after the assessment.
        </p>
      </div>

      <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {FEATURED_CAREERS.map((career, i) => (
          <motion.div
            key={career.role}
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.45, delay: (i % 6) * 0.06 }}
            className="surface-card flex flex-col p-6 shadow-soft transition hover:shadow-card"
          >
            <div className="flex items-start justify-between gap-3">
              <h3 className="font-display text-lg font-semibold leading-snug">{career.role}</h3>
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border-2 border-[rgb(var(--accent-teal))] text-sm font-bold text-[rgb(var(--accent-teal))]">
                {career.matchExample}%
              </div>
            </div>

            <p className="mt-3 text-xs text-[rgb(var(--text-muted))]">Education route</p>
            <p className="text-sm text-[rgb(var(--text-secondary))]">{career.educationRoute}</p>

            <div className="mt-3 flex flex-wrap items-center gap-2">
              <span className={`rounded-pill px-2.5 py-1 text-[10px] font-semibold ${DEMAND_STYLES[career.demand]}`}>
                {career.demand}
              </span>
              <span className="text-xs font-medium text-[rgb(var(--text-secondary))]">{career.salaryRange}</span>
            </div>

            <div className="mt-4 flex flex-wrap gap-1.5">
              {career.skills.map((skill) => (
                <span
                  key={skill}
                  className="rounded-pill bg-[rgb(var(--bg-muted))] px-2.5 py-1 text-[10px] font-medium text-[rgb(var(--text-secondary))]"
                >
                  {skill}
                </span>
              ))}
            </div>

            <Link
              to={ROUTES.careers}
              className="mt-5 inline-flex items-center gap-1 text-sm font-semibold text-[rgb(var(--accent-indigo))]"
            >
              View details <ArrowRight size={14} />
            </Link>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
