import { FormData, FormErrors } from "@/types/form";

export const useFormValidation = () => {
  const validateEmail = (email: string): boolean => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  const validatePhone = (phone: string): boolean => {
    const phoneRegex = /^\d{10}$/;
    return phoneRegex.test(phone);
  };

  const validateStep1 = (data: FormData): FormErrors => {
    const errors: FormErrors = {};

    if (!data.name.trim()) {
      errors.name = "Name is required";
    }

    if (!data.email.trim()) {
      errors.email = "Email is required";
    } else if (!validateEmail(data.email)) {
      errors.email = "Please enter a valid email";
    }

    if (!data.phone.trim()) {
      errors.phone = "Phone is required";
    } else if (!validatePhone(data.phone)) {
      errors.phone = "Phone must be 10 digits";
    }

    if (!data.resume) {
      errors.resume = "Resume is required";
    } else if (data.resume.size > 2 * 1024 * 1024) {
      errors.resume = "Resume must be 2MB or less";
    }

    return errors;
  };

  const validateStep2 = (data: FormData): FormErrors => {
    const errors: FormErrors = {};

    if (!data.selectedRole) {
      errors.selectedRole = "Please select a job role";
    }

    if (data.selectedRole === "Frontend Developer" && !data.techStack?.trim()) {
      errors.techStack = "Tech stack is required";
    }

    if (data.selectedRole === "Backend Developer" && !data.preferredLanguage?.trim()) {
      errors.preferredLanguage = "Preferred language is required";
    }

    if (data.selectedRole === "Designer" && !data.portfolioUrl?.trim()) {
      errors.portfolioUrl = "Portfolio URL is required";
    }

    return errors;
  };

  return { validateStep1, validateStep2 };
};
