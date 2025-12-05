import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { FormData, FormErrors, JobRole } from "@/types/form";
import { fetchJobRoles } from "@/data/mockApi";
import { useFormValidation } from "@/hooks/useFormValidation";
import ProgressBar from "./ProgressBar";
import Step1PersonalDetails from "./Step1PersonalDetails";
import Step2JobPreferences from "./Step2JobPreferences";
import Step3Preview from "./Step3Preview";
import { ChevronLeft, ChevronRight, Send } from "lucide-react";

const STORAGE_KEY = "job_application_form";

const initialFormData: FormData = {
  name: "",
  email: "",
  phone: "",
  resume: null,
  selectedRole: "",
  techStack: "",
  preferredLanguage: "",
  portfolioUrl: "",
};

const JobApplicationForm = () => {
  const [currentStep, setCurrentStep] = useState(0);
  const [formData, setFormData] = useState<FormData>(initialFormData);
  const [errors, setErrors] = useState<FormErrors>({});
  const [jobRoles, setJobRoles] = useState<JobRole[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const { toast } = useToast();
  const { validateStep1, validateStep2 } = useFormValidation();

  useEffect(() => {
    const loadData = async () => {
      const roles = await fetchJobRoles();
      setJobRoles(roles);
      setIsLoading(false);
    };
    loadData();

    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        setFormData((prev) => ({ ...prev, ...parsed, resume: null }));
      } catch (e) {
        console.error("Failed to parse saved form data");
      }
    }
  }, []);

  useEffect(() => {
    const { resume, ...dataToSave } = formData;
    localStorage.setItem(STORAGE_KEY, JSON.stringify(dataToSave));
  }, [formData]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof FormErrors]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleFileChange = (file: File | null) => {
    setFormData((prev) => ({ ...prev, resume: file }));
    if (errors.resume) {
      setErrors((prev) => ({ ...prev, resume: undefined }));
    }
  };

  const handleSelectChange = (value: string) => {
    setFormData((prev) => ({
      ...prev,
      selectedRole: value,
      techStack: "",
      preferredLanguage: "",
      portfolioUrl: "",
    }));
    if (errors.selectedRole) {
      setErrors((prev) => ({ ...prev, selectedRole: undefined }));
    }
  };

  const validateCurrentStep = (): boolean => {
    let stepErrors: FormErrors = {};

    if (currentStep === 0) {
      stepErrors = validateStep1(formData);
    } else if (currentStep === 1) {
      stepErrors = validateStep2(formData);
    }

    setErrors(stepErrors);
    return Object.keys(stepErrors).length === 0;
  };

  const handleNext = () => {
    if (validateCurrentStep()) {
      setCurrentStep((prev) => prev + 1);
    }
  };

  const handlePrevious = () => {
    setCurrentStep((prev) => prev - 1);
  };

  const handleSubmit = () => {
    console.log("Form Submitted:", formData);
    toast({
      title: "Application Submitted",
      description: "Thank you for your application. We will be in touch soon.",
    });
    localStorage.removeItem(STORAGE_KEY);
    setFormData(initialFormData);
    setCurrentStep(0);
  };

  const renderStep = () => {
    switch (currentStep) {
      case 0:
        return (
          <Step1PersonalDetails
            formData={formData}
            errors={errors}
            onChange={handleChange}
            onFileChange={handleFileChange}
          />
        );
      case 1:
        return (
          <Step2JobPreferences
            formData={formData}
            errors={errors}
            jobRoles={jobRoles}
            isLoading={isLoading}
            onChange={handleChange}
            onSelectChange={handleSelectChange}
          />
        );
      case 2:
        return <Step3Preview formData={formData} />;
      default:
        return null;
    }
  };

  return (
    <div className="w-full max-w-lg mx-auto">
      <ProgressBar currentStep={currentStep} totalSteps={3} />

      <div className="bg-card rounded-xl shadow-soft p-6 sm:p-8">
        {renderStep()}

        <div className="flex justify-between mt-8 pt-6 border-t border-border">
          {currentStep > 0 ? (
            <Button variant="outline" onClick={handlePrevious}>
              <ChevronLeft className="w-4 h-4 mr-1" />
              Back
            </Button>
          ) : (
            <div />
          )}

          {currentStep < 2 ? (
            <Button onClick={handleNext}>
              Next
              <ChevronRight className="w-4 h-4 ml-1" />
            </Button>
          ) : (
            <Button onClick={handleSubmit}>
              Submit
              <Send className="w-4 h-4 ml-1" />
            </Button>
          )}
        </div>
      </div>
    </div>
  );
};

export default JobApplicationForm;
