export interface JobRole {
  id: number;
  role: string;
  fields: string[];
}

export interface FormData {
  // Step 1 - Personal Details
  name: string;
  email: string;
  phone: string;
  resume: File | null;
  
  // Step 2 - Job Preferences
  selectedRole: string;
  techStack?: string;
  preferredLanguage?: string;
  portfolioUrl?: string;
}

export interface FormErrors {
  name?: string;
  email?: string;
  phone?: string;
  resume?: string;
  selectedRole?: string;
  techStack?: string;
  preferredLanguage?: string;
  portfolioUrl?: string;
}
