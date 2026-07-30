import { motion } from "framer-motion";
import { ChevronRight } from "lucide-react";
import { ALTERNATIVE_ROUTE_DEMO } from "@/data/homeContent";

export function AlternativeRoutesDemo() {
  return (
    <section className="bg-navy-900 py-20 text-white dark:bg-[rgb(var(--bg-muted))]">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="max-w-xl">
          <p className="text-xs font-semibold uppercase tracking-wide text-teal-300">One career, many doors</p>
          <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl">
            Every path to {ALTERNATIVE_ROUTE_DEMO.career} — mapped
          </h2>
          <p className="mt-2 text-sm text-navy-200">
            There's rarely only one way in. PathPilot lays out every reasonable route so a
            single stream choice never feels like a locked door.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-5 lg:grid-cols-2">
          {ALTERNATIVE_ROUTE_DEMO.routes.map((route, i) => (
            <motion.div
              key={route.label}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.45, delay: i * 0.08 }}
              className="rounded-lg border border-white/10 bg-white/5 p-5"
            >
              <p className="text-xs font-semibold uppercase tracking-wide text-teal-300">{route.label}</p>
              <div className="mt-3 flex flex-wrap items-center gap-2">
                {route.chain.map((step, idx) => (
                  <span key={step} className="flex items-center gap-2">
                    <span className="rounded-pill bg-white/10 px-3 py-1.5 text-xs font-medium">{step}</span>
                    {idx < route.chain.length - 1 && (
                      <ChevronRight size={14} className="text-navy-300" aria-hidden="true" />
                    )}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
