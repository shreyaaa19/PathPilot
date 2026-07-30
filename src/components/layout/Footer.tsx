import { Link } from "react-router-dom";
import { Compass, Github } from "lucide-react";
import { ROUTES } from "@/constants/routes";

const FOOTER_COLUMNS: { title: string; links: { label: string; to: string }[] }[] = [
  {
    title: "Product",
    links: [
      { label: "Start Assessment", to: ROUTES.onboarding },
      { label: "Results Dashboard", to: ROUTES.results },
      { label: "Compare Paths", to: ROUTES.compare },
      { label: "Roadmap Builder", to: ROUTES.roadmap },
    ],
  },
  {
    title: "Education",
    links: [
      { label: "Explore Courses", to: ROUTES.courses },
      { label: "Entrance Exams", to: ROUTES.exams },
      { label: "Scholarships", to: ROUTES.scholarships },
    ],
  },
  {
    title: "Careers",
    links: [
      { label: "Explore Careers", to: ROUTES.careers },
      { label: "Salary Explorer", to: ROUTES.jobsSalary },
      { label: "Future Scope", to: ROUTES.careers },
    ],
  },
  {
    title: "Resources",
    links: [
      { label: "About PathPilot", to: ROUTES.about },
      { label: "Disclaimer", to: "/#disclaimer" },
      { label: "Privacy", to: "/#privacy" },
      { label: "Contact", to: "/#contact" },
    ],
  },
];

export function Footer() {
  return (
    <footer className="border-t border-[rgb(var(--border-subtle))] bg-[rgb(var(--bg-surface))]">
      <div className="mx-auto max-w-7xl px-5 py-14 sm:px-8">
        <div className="grid grid-cols-2 gap-10 sm:grid-cols-3 lg:grid-cols-6">
          <div className="col-span-2 lg:col-span-2">
            <Link to={ROUTES.home} className="flex items-center gap-2 font-display text-lg font-semibold">
              <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-500 via-violet-600 to-teal-500 text-white">
                <Compass size={17} aria-hidden="true" />
              </span>
              PathPilot
            </Link>
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-[rgb(var(--text-muted))]">
              Explore every path. Choose with clarity. Structured guidance for
              students navigating what comes after Class 10, Class 12,
              diploma, or degree.
            </p>
            <a
              href="https://github.com"
              target="_blank"
              rel="noreferrer"
              aria-label="PathPilot on GitHub"
              className="mt-4 inline-flex h-9 w-9 items-center justify-center rounded-full border border-[rgb(var(--border-subtle))] text-[rgb(var(--text-secondary))] transition hover:text-[rgb(var(--accent-indigo))]"
            >
              <Github size={16} />
            </a>
          </div>

          {FOOTER_COLUMNS.map((col) => (
            <div key={col.title}>
              <h3 className="text-xs font-semibold uppercase tracking-wide text-[rgb(var(--text-muted))]">
                {col.title}
              </h3>
              <ul className="mt-3 flex flex-col gap-2.5">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      to={link.to}
                      className="text-sm text-[rgb(var(--text-secondary))] transition hover:text-[rgb(var(--accent-indigo))]"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div
          id="disclaimer"
          className="mt-12 rounded-lg border border-[rgb(var(--border-subtle))] bg-[rgb(var(--bg-muted))] p-5 text-xs leading-relaxed text-[rgb(var(--text-muted))]"
        >
          <strong className="text-[rgb(var(--text-secondary))]">Disclaimer:</strong>{" "}
          Career matches, salary ranges, demand ratings, and future-scope
          estimates on PathPilot are informational and generated from a
          transparent scoring model, not guarantees. They may vary by
          country, institution, industry, employer, economic conditions, and
          individual performance. PathPilot does not replace professional
          career counselling — please discuss major decisions with parents,
          teachers, counsellors, and qualified professionals.
        </div>

        <div className="mt-8 flex flex-col items-start justify-between gap-3 border-t border-[rgb(var(--border-subtle))] pt-6 text-xs text-[rgb(var(--text-muted))] sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} PathPilot. All sample data is for demonstration.</p>
          <p id="privacy">Saved profiles and assessments stay in your browser's local storage.</p>
        </div>
      </div>
    </footer>
  );
}
