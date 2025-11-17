
export interface RecommendedItem {
  name: string;
  reason: string;
}

export interface CareerPath {
  title: string;
  description: string;
  suggested_roles: string[];
}

export interface CareerAnalysis {
  summary: string;
  skillStrengths: string[];
  skillGaps: string[];
  recommendedCareerPaths: CareerPath[];
  recommendedCertifications: RecommendedItem[];
}

export enum InputType {
  RESUME = 'resume',
  PROFILE = 'profile',
}
