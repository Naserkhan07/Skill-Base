export interface CourseProfile {
  overview: string;
  goals: string[];
  examples: { title: string; language: string; code: string }[];
  label?: string;
  icon?: string;
  color?: string;
  sections?: { title: string; topics: string[] }[];
}