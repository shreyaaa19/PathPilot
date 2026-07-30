import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight, Compass } from "lucide-react";
import { ROUTES } from "@/constants/routes";

export function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-path-gradient">
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-5 pb-20 pt-16 sm:px-8 sm:pt-24 lg:grid-cols-2 lg:pb-28">
        <div>
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-1.5 rounded-pill border border-[rgb(var(--border-subtle))] bg-[rgb(var(--bg-surface))] px-3.5 py-1.5 text-xs font-semibold text-[rgb(var(--accent-indigo))]"
          >
            <Compass size={13} aria-hidden="true" />
            Guidance after Class 10, Class 12, diploma & degree
          </motion.span>

          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="mt-5 font-display text-4xl font-semibold leading-[1.08] tracking-tight text-[rgb(var(--text-primary))] sm:text-5xl lg:text-[3.4rem]"
          >
            Explore every path.
            <br />
            <span className="text-gradient">Choose with clarity.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mt-5 max-w-lg text-base leading-relaxed text-[rgb(var(--text-secondary))] sm:text-lg"
          >
            PathPilot turns your interests, ability, and circumstances into a
            transparent, weighted map of education and career pathways — with
            every recommendation explained, not just guessed.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="mt-8 flex flex-col gap-3 sm:flex-row"
          >
            <Link
              to={ROUTES.onboarding}
              className="inline-flex items-center justify-center gap-2 rounded-pill bg-indigo-600 px-6 py-3.5 text-sm font-semibold text-white shadow-glow transition hover:bg-indigo-700"
            >
              Start Assessment
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
            <Link
              to={ROUTES.careers}
              className="inline-flex items-center justify-center gap-2 rounded-pill border border-[rgb(var(--border-strong))] bg-[rgb(var(--bg-surface))] px-6 py-3.5 text-sm font-semibold text-[rgb(var(--text-primary))] transition hover:border-[rgb(var(--accent-indigo))]"
            >
              Explore Paths
            </Link>
          </motion.div>

          <p className="mt-5 text-xs text-[rgb(var(--text-muted))]">
            Free to start · No sign-up required · Runs entirely in your browser
          </p>
        </div>

        <div className="relative">
          <PathwayIllustration />

          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="glass absolute -left-2 top-6 hidden animate-float rounded-md px-4 py-3 shadow-card sm:block"
          >
            <p className="text-[10px] font-semibold uppercase tracking-wide text-[rgb(var(--text-muted))]">Match</p>
            <p className="font-display text-xl font-semibold text-[rgb(var(--accent-teal))]">92%</p>
            <p className="text-xs text-[rgb(var(--text-secondary))]">Software Developer</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.65 }}
            className="glass absolute -right-2 bottom-8 hidden animate-float rounded-md px-4 py-3 shadow-card [animation-delay:1.2s] sm:block"
          >
            <p className="text-[10px] font-semibold uppercase tracking-wide text-[rgb(var(--text-muted))]">Duration</p>
            <p className="font-display text-xl font-semibold text-[rgb(var(--accent-indigo))]">4 yrs</p>
            <p className="text-xs text-[rgb(var(--text-secondary))]">B.Tech · ₹4L–₹28L/yr</p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

/**
 * Signature hero visual: a single origin point branching into multiple
 * education routes, each ending in a career node — the core mental model
 * of the whole product, drawn as inline SVG with an animated path-draw.
 */
function PathwayIllustration() {
  const branches = [
    { path: "M40,150 C120,150 120,60 220,60", label: "B.Tech CSE", end: { x: 220, y: 60 } },
    { path: "M40,150 C120,150 120,110 220,110", label: "BCA → MCA", end: { x: 220, y: 110 } },
    { path: "M40,150 C120,150 120,150 220,150", label: "Diploma", end: { x: 220, y: 150 } },
    { path: "M40,150 C120,150 120,190 220,190", label: "Certification", end: { x: 220, y: 190 } },
    { path: "M40,150 C120,150 120,240 220,240", label: "Vocational", end: { x: 220, y: 240 } },
  ];

  return (
    <svg
      viewBox="0 0 320 300"
      role="img"
      aria-label="One student profile branching into five education routes, each leading toward a career outcome"
      className="w-full max-w-md"
    >
      <circle cx="40" cy="150" r="14" fill="rgb(var(--accent-indigo))" />
      <text x="40" y="180" textAnchor="middle" className="fill-[rgb(var(--text-muted))] text-[9px]">
        You
      </text>

      {branches.map((b, i) => (
        <g key={b.label}>
          <path
            d={b.path}
            fill="none"
            stroke={i % 2 === 0 ? "rgb(var(--accent-violet))" : "rgb(var(--accent-teal))"}
            strokeWidth="2.5"
            strokeDasharray="400"
            strokeDashoffset="400"
            className="animate-path-draw"
            style={{ animationDelay: `${0.2 + i * 0.15}s` }}
          />
          <circle cx={b.end.x} cy={b.end.y} r="6" fill="rgb(var(--accent-teal))" opacity={0.9} />
          <text
            x={b.end.x + 12}
            y={b.end.y + 3}
            className="fill-[rgb(var(--text-secondary))] text-[9px] font-medium"
          >
            {b.label}
          </text>
        </g>
      ))}

      <circle cx="280" cy="150" r="16" fill="rgb(var(--accent-teal))" opacity="0.15" />
      <circle cx="280" cy="150" r="9" fill="rgb(var(--accent-teal))" />
      <text x="280" y="180" textAnchor="middle" className="fill-[rgb(var(--text-muted))] text-[9px]">
        Software Developer
      </text>
    </svg>
  );
}
