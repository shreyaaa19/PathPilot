import { motion } from "framer-motion";
import { Quote } from "lucide-react";
import { TESTIMONIALS } from "@/data/homeContent";

export function Testimonials() {
  return (
    <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8">
      <div className="max-w-xl">
        <p className="text-xs font-semibold uppercase tracking-wide text-[rgb(var(--accent-violet))]">
          Demonstration testimonials
        </p>
        <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight sm:text-4xl">
          What clarity sounds like
        </h2>
        <p className="mt-2 text-xs text-[rgb(var(--text-muted))]">
          Illustrative sample quotes for this demo — not real user submissions.
        </p>
      </div>

      <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-3">
        {TESTIMONIALS.map((t, i) => (
          <motion.figure
            key={t.name}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.45, delay: i * 0.08 }}
            className="surface-card flex flex-col p-6 shadow-soft"
          >
            <Quote size={20} className="text-[rgb(var(--accent-teal))]" aria-hidden="true" />
            <blockquote className="mt-3 text-sm leading-relaxed text-[rgb(var(--text-secondary))]">
              "{t.quote}"
            </blockquote>
            <figcaption className="mt-4 text-xs">
              <span className="font-semibold text-[rgb(var(--text-primary))]">{t.name}</span>
              <span className="text-[rgb(var(--text-muted))]"> · {t.context}</span>
            </figcaption>
          </motion.figure>
        ))}
      </div>
    </section>
  );
}
