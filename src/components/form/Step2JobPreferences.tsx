import { FormData, FormErrors, JobRole } from "@/types/form";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import FormInput from "./FormInput";

interface Step2Props {
  formData: FormData;
  errors: FormErrors;
  jobRoles: JobRole[];
  isLoading: boolean;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onSelectChange: (value: string) => void;
}

const Step2JobPreferences = ({
  formData,
  errors,
  jobRoles,
  isLoading,
  onChange,
  onSelectChange,
}: Step2Props) => {
  const selectedRoleData = jobRoles.find((r) => r.role === formData.selectedRole);

  return (
    <div className="space-y-5 animate-fade-in">
      <div>
        <h2 className="text-xl font-semibold text-foreground">Job Preferences</h2>
        <p className="text-sm text-muted-foreground mt-1">
          Select your desired position
        </p>
      </div>

      <div className="space-y-2">
        <Label className="text-sm font-medium text-foreground">Job Role</Label>
        <Select
          value={formData.selectedRole}
          onValueChange={onSelectChange}
          disabled={isLoading}
        >
          <SelectTrigger
            className={`h-11 ${errors.selectedRole ? "border-destructive" : ""}`}
          >
            <SelectValue placeholder={isLoading ? "Loading roles..." : "Select a role"} />
          </SelectTrigger>
          <SelectContent>
            {jobRoles.map((role) => (
              <SelectItem key={role.id} value={role.role}>
                {role.role}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        {errors.selectedRole && (
          <p className="text-sm text-destructive">{errors.selectedRole}</p>
        )}
      </div>

      {selectedRoleData?.fields.includes("techStack") && (
        <FormInput
          label="Tech Stack"
          name="techStack"
          value={formData.techStack || ""}
          onChange={onChange}
          error={errors.techStack}
          placeholder="React, TypeScript, Node.js"
        />
      )}

      {selectedRoleData?.fields.includes("preferredLanguage") && (
        <FormInput
          label="Preferred Language"
          name="preferredLanguage"
          value={formData.preferredLanguage || ""}
          onChange={onChange}
          error={errors.preferredLanguage}
          placeholder="Python, Java, Go"
        />
      )}

      {selectedRoleData?.fields.includes("portfolioUrl") && (
        <FormInput
          label="Portfolio URL"
          name="portfolioUrl"
          type="url"
          value={formData.portfolioUrl || ""}
          onChange={onChange}
          error={errors.portfolioUrl}
          placeholder="https://yourportfolio.com"
        />
      )}
    </div>
  );
};

export default Step2JobPreferences;
