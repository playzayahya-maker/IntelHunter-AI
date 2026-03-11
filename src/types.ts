/** Represents an individual contact within a recruitment lead */
export interface LeadContact {
  role: string;   // e.g., "Hiring Manager" or "HR Manager"
  name: string;   // Full name of the contact
  email: string;  // Professional email (direct or pattern-based fallback)
}

/** Represents a single recruitment lead returned by the AI Hunter Agent */
export interface RecruitmentLead {
  company_name: string;
  website: string;
  leads: LeadContact[];  // MUST contain at least Hiring Manager + HR Manager
  pitch_hook: string;
}

/** Application state for the search operation */
export type SearchStatus = 'idle' | 'loading' | 'success' | 'error';

/** Regions available for recruitment intelligence */
export const REGIONS = [
  'France',
  'Canada',
  'United States',
  'United Kingdom',
  'Germany',
  'Switzerland',
  'Belgium',
  'Netherlands',
  'Australia',
  'Spain',
  'Italy',
  'Portugal',
  'Japan',
  'Singapore',
  'UAE',
  'Brazil',
  'India',
  'South Africa',
  'Sweden',
  'Norway',
] as const;

export type Region = (typeof REGIONS)[number];
