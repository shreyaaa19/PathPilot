import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { PATHWAY_CATEGORIES } from "@/data/homeContent";
import { ROUTES } from "@/constants/routes";

export function CategoryGrid() {
  return (
    <section className="bg-[rgb(var(--bg-surface))] py-20">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
          <div className="max-w-xl">
            <p className="text-xs font-semibold uppercase tracking-wide text-[rgb(var(--accent-violet))]">Where to begin</p>
            <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight sm:text-4xl">
              Sixteen worlds of work, one starting point
            </h2>
          </div>
          <Link
            to={ROUTES.careers}
            className="hidden items-center gap-1 text-sm font-semibold text-[rgb(var(--accent-indigo))] sm:inline-flex"
          >
            View all careers <ArrowUpRight size={15} />
          </Link>
        </div>

        <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {PATHWAY_CATEGORIES.map((cat, i) => {
            const Icon = cat.icon;
            return (
              <motion.div
                key={cat.name}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.4, delay: (i % 8) * 0.05 }}
              >
                <Link
                  to={ROUTES.careers}
                  className="group flex h-full flex-col rounded-lg border border-[rgb(var(--border-subtle))] bg-[rgb(var(--bg-canvas))] p-5 transition hover:-translate-y-1 hover:border-[rgb(var(--accent-indigo))] hover:shadow-card"
                >
                  <span className="flex h-10 w-10 items-center justify-center rounded-md bg-[rgb(var(--bg-muted))] text-[rgb(var(--accent-indigo))] transition group-hover:bg-indigo-600 group-hover:text-white">
                    <Icon size={18} aria-hidden="true" />
                  </span>
                  <h3 className="mt-4 text-sm font-semibold leading-snug">{cat.name}</h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-[rgb(var(--text-muted))]">
                    {cat.description}
                  </p>
                  <p className="mt-3 text-[11px] font-medium text-[rgb(var(--accent-teal))]">
                    {cat.sampleCareerCount}+ sample careers
                  </p>
                </Link>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
