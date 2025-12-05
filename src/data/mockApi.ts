import { JobRole } from "@/types/form";

export const jobRoles: JobRole[] = [
  { id: 1, role: "Frontend Developer", fields: ["techStack"] },
  { id: 2, role: "Backend Developer", fields: ["preferredLanguage"] },
  { id: 3, role: "Designer", fields: ["portfolioUrl"] },
];

export const fetchJobRoles = (): Promise<JobRole[]> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(jobRoles);
    }, 500);
  });
};
