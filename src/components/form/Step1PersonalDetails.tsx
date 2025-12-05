import { FormData, FormErrors } from "@/types/form";
import FormInput from "./FormInput";
import FileUpload from "./FileUpload";

interface Step1Props {
  formData: FormData;
  errors: FormErrors;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onFileChange: (file: File | null) => void;
}

const Step1PersonalDetails = ({
  formData,
  errors,
  onChange,
  onFileChange,
}: Step1Props) => {
  return (
    <div className="space-y-5 animate-fade-in">
      <div>
        <h2 className="text-xl font-semibold text-foreground">Personal Details</h2>
        <p className="text-sm text-muted-foreground mt-1">
          Tell us about yourself
        </p>
      </div>

      <FormInput
        label="Full Name"
        name="name"
        value={formData.name}
        onChange={onChange}
        error={errors.name}
        placeholder="John Doe"
      />

      <FormInput
        label="Email Address"
        name="email"
        type="email"
        value={formData.email}
        onChange={onChange}
        error={errors.email}
        placeholder="john@example.com"
      />

      <FormInput
        label="Phone Number"
        name="phone"
        type="tel"
        value={formData.phone}
        onChange={onChange}
        error={errors.phone}
        placeholder="1234567890"
      />

      <FileUpload
        label="Resume"
        file={formData.resume}
        onFileChange={onFileChange}
        error={errors.resume}
      />
    </div>
  );
};

export default Step1PersonalDetails;
