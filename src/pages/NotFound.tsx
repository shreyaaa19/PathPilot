import { Link } from "react-router-dom";
import { Compass, ArrowLeft } from "lucide-react";
import { ROUTES } from "@/constants/routes";

export default function NotFound() {
  return (
    <div className="relative flex min-h-[80vh] items-center justify-center overflow-hidden bg-path-gradient px-6">
      <div className="relative z-10 flex flex-col items-center text-center">
        <span className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-indigo-500 via-violet-600 to-teal-500 text-white shadow-glow">
          <Compass size={28} aria-hidden="true" />
        </span>
        <p className="mt-6 font-display text-6xl font-semibold text-gradient">404</p>
        <h1 className="mt-3 font-display text-2xl font-semibold text-[rgb(var(--text-primary))]">
          This path doesn't exist yet
        </h1>
        <p className="mt-2 max-w-sm text-sm text-[rgb(var(--text-secondary))]">
          The page you're looking for may have moved, or the route was
          typed incorrectly. Let's get you back to a path that does.
        </p>
        <Link
          to={ROUTES.home}
          className="mt-7 inline-flex items-center gap-2 rounded-pill bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white shadow-soft transition hover:bg-indigo-700"
        >
          <ArrowLeft size={16} aria-hidden="true" />
          Back to homepage
        </Link>
      </div>
    </div>
  );
}
