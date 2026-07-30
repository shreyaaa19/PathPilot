import { Routes, Route } from "react-router-dom";
import { RootLayout } from "@/components/layout/RootLayout";
import { ErrorBoundary } from "@/components/common/ErrorBoundary";
import { ComingSoon } from "@/components/common/ComingSoon";
import Landing from "@/pages/Landing";
import NotFound from "@/pages/NotFound";
import { ROUTES } from "@/constants/routes";

/** Routes not yet implemented render a ComingSoon placeholder that names
 * the phase which builds them, so navigation never leads to a dead link. */
const PLACEHOLDER_ROUTES: { path: string; title: string; phase: string }[] = [
  { path: ROUTES.onboarding, title: "Student Onboarding", phase: "Phase 2" },
  { path: ROUTES.assessmentInterest, title: "Interest Assessment", phase: "Phase 2" },
  { path: ROUTES.assessmentAptitude, title: "Aptitude Assessment", phase: "Phase 2" },
  { path: ROUTES.assessmentPersonality, title: "Personality Assessment", phase: "Phase 2" },
  { path: ROUTES.assessmentPreferences, title: "Career Preference Assessment", phase: "Phase 2" },
  { path: ROUTES.results, title: "Results Dashboard", phase: "Phase 3" },
  { path: ROUTES.courses, title: "Higher Education Explorer", phase: "Phase 4" },
  { path: ROUTES.courseDetail, title: "Education Path Detail", phase: "Phase 4" },
  { path: ROUTES.careers, title: "Career Explorer", phase: "Phase 4" },
  { path: ROUTES.careerDetail, title: "Career Detail", phase: "Phase 4" },
  { path: ROUTES.compare, title: "Career Comparison", phase: "Phase 5" },
  { path: ROUTES.simulator, title: "What-If Simulator", phase: "Phase 5" },
  { path: ROUTES.roadmap, title: "Personal Roadmap Builder", phase: "Phase 5" },
  { path: ROUTES.exams, title: "Entrance Exam Explorer", phase: "Phase 6" },
  { path: ROUTES.scholarships, title: "Scholarship Explorer", phase: "Phase 6" },
  { path: ROUTES.jobsSalary, title: "Job & Salary Explorer", phase: "Phase 6" },
  { path: ROUTES.dashboard, title: "Student Dashboard", phase: "Phase 6" },
  { path: ROUTES.reports, title: "Printable Reports", phase: "Phase 6" },
  { path: ROUTES.admin, title: "Admin Data Management", phase: "Phase 7" },
  { path: ROUTES.settings, title: "Settings", phase: "Phase 6" },
  { path: ROUTES.about, title: "About PathPilot", phase: "Phase 6" },
  { path: ROUTES.signIn, title: "Sign In", phase: "a future phase" },
];

export default function App() {
  return (
    <ErrorBoundary>
      <Routes>
        <Route element={<RootLayout />}>
          <Route path={ROUTES.home} element={<Landing />} />
          {PLACEHOLDER_ROUTES.map((route) => (
            <Route
              key={route.path}
              path={route.path}
              element={<ComingSoon title={route.title} phase={route.phase} />}
            />
          ))}
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </ErrorBoundary>
  );
}
