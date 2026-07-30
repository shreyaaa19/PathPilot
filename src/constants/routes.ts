/**
 * Centralised route paths. Every <Link> and navigate() call should import
 * from here instead of hard-coding strings, so the route map stays a
 * single source of truth as new phases add pages.
 */
export const ROUTES = {
  home: "/",
  onboarding: "/onboarding",
  assessmentInterest: "/assessment/interest",
  assessmentAptitude: "/assessment/aptitude",
  assessmentPersonality: "/assessment/personality",
  assessmentPreferences: "/assessment/preferences",
  results: "/results",
  courses: "/courses",
  courseDetail: "/courses/:slug",
  careers: "/careers",
  careerDetail: "/careers/:slug",
  compare: "/compare",
  simulator: "/simulator",
  roadmap: "/roadmap",
  exams: "/exams",
  scholarships: "/scholarships",
  jobsSalary: "/jobs-salary",
  dashboard: "/dashboard",
  reports: "/reports",
  settings: "/settings",
  admin: "/admin",
  about: "/about",
  signIn: "/sign-in",
} as const;

export type RouteKey = keyof typeof ROUTES;
