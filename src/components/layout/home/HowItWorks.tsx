import { motion } from "framer-motion";
import { HOW_IT_WORKS } from "@/data/homeContent";

export function HowItWorks() {
  return (
    <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8">
      <div className="max-w-xl">
        <p className="text-xs font-semibold uppercase tracking-wide text-[rgb(var(--accent-teal))]">How it works</p>
        <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight sm:text-4xl">
          Four steps from unsure to a clear plan
        </h2>
      </div>

      <ol className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {HOW_IT_WORKS.map((step, i) => (
          <motion.li
            key={step.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5, delay: i * 0.08 }}
            className="surface-card relative flex flex-col p-6 shadow-soft"
          >
            <span className="font-display text-3xl font-semibold text-[rgb(var(--border-strong))]">
              {String(i + 1).padStart(2, "0")}
            </span>
            <h3 className="mt-3 text-base font-semibold">{step.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-[rgb(var(--text-secondary))]">
              {step.description}
            </p>
          </motion.li>
        ))}
      </ol>
    </section>
  );
}
