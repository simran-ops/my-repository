import { FormData } from "@/types/form";
import { FileText } from "lucide-react";

interface Step3Props {
  formData: FormData;
}

const PreviewItem = ({ label, value }: { label: string; value: string }) => (
  <div className="py-3 border-b border-border last:border-0">
    <p className="text-sm text-muted-foreground">{label}</p>
    <p className="text-foreground font-medium mt-0.5">{value}</p>
  </div>
);

const Step3Preview = ({ formData }: Step3Props) => {
  return (
    <div className="space-y-5 animate-fade-in">
      <div>
        <h2 className="text-xl font-semibold text-foreground">Review Application</h2>
        <p className="text-sm text-muted-foreground mt-1">
          Please verify your information
        </p>
      </div>

      <div className="bg-secondary/50 rounded-lg p-5">
        <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wide mb-2">
          Personal Details
        </h3>
        <PreviewItem label="Full Name" value={formData.name} />
        <PreviewItem label="Email" value={formData.email} />
        <PreviewItem label="Phone" value={formData.phone} />
        
        {formData.resume && (
          <div className="py-3">
            <p className="text-sm text-muted-foreground">Resume</p>
            <div className="flex items-center gap-2 mt-1">
              <FileText className="w-4 h-4 text-primary" />
              <span className="text-foreground font-medium">{formData.resume.name}</span>
            </div>
          </div>
        )}
      </div>

      <div className="bg-secondary/50 rounded-lg p-5">
        <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wide mb-2">
          Job Preferences
        </h3>
        <PreviewItem label="Selected Role" value={formData.selectedRole} />
        
        {formData.techStack && (
          <PreviewItem label="Tech Stack" value={formData.techStack} />
        )}
        
        {formData.preferredLanguage && (
          <PreviewItem label="Preferred Language" value={formData.preferredLanguage} />
        )}
        
        {formData.portfolioUrl && (
          <PreviewItem label="Portfolio URL" value={formData.portfolioUrl} />
        )}
      </div>
    </div>
  );
};

export default Step3Preview;
