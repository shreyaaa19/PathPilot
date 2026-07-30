/**
 * Shared domain types. Career and EducationPath mirror the schema in the
 * project spec; they are defined now so Phase 1 layout/nav components and
 * later data files (Phase 3+) share one contract.
 */

export type FutureDemand =
  | "Emerging opportunity"
  | "Strong outlook"
  | "Stable outlook"
  | "Changing role"
  | "High reskilling need";

export type AutomationRisk = "Low" | "Moderate" | "High";
export type CostLevel = "Budget" | "Moderate" | "Premium";

export interface SalaryRange {
  region: string;
  entry: string;
  mid: string;
  senior: string;
}

export interface Career {
  id: string;
  title: string;
  slug: string;
  category: string;
  description: string;
  interestTags: string[];
  aptitudeTags: string[];
  personalityTags: string[];
  workStyleTags: string[];
  requiredSubjects: string[];
  eligibleStreams: string[];
  minimumEducation: string;
  educationPathIds: string[];
  alternativeRouteIds: string[];
  skills: string[];
  softSkills: string[];
  entranceExamIds: string[];
  salaryRanges: SalaryRange[];
  futureDemand: FutureDemand;
  automationRisk: AutomationRisk;
  governmentScope: boolean;
  privateScope: boolean;
  abroadScope: boolean;
  remoteScope: boolean;
  durationRange: string;
  costLevel: CostLevel;
  advantages: string[];
  challenges: string[];
  roadmap: string[];
  relatedCareerIds: string[];
}

export interface EducationPath {
  id: string;
  title: string;
  category: string;
  level: string;
  eligibleStreams: string[];
  requiredSubjects: string[];
  eligibility: string[];
  duration: string;
  feeLevel: CostLevel;
  entranceExamIds: string[];
  skillsDeveloped: string[];
  careerIds: string[];
  higherStudyOptions: string[];
  governmentScope: boolean;
  privateScope: boolean;
  abroadScope: boolean;
  alternativePaths: string[];
}

export interface PathwayCategory {
  id: string;
  name: string;
  description: string;
  icon: string;
  careerCount: number;
}
