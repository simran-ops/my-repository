interface ProgressBarProps {
  currentStep: number;
  totalSteps: number;
}

const steps = ["Personal Details", "Job Preferences", "Preview"];

const ProgressBar = ({ currentStep, totalSteps }: ProgressBarProps) => {
  const progress = ((currentStep) / totalSteps) * 100;

  return (
    <div className="w-full mb-8">
      <div className="flex justify-between mb-3">
        {steps.map((step, index) => (
          <div
            key={step}
            className={`text-sm font-medium transition-colors ${
              index < currentStep
                ? "text-primary"
                : index === currentStep
                ? "text-foreground"
                : "text-muted-foreground"
            }`}
          >
            <span className="hidden sm:inline">{step}</span>
            <span className="sm:hidden">Step {index + 1}</span>
          </div>
        ))}
      </div>
      <div className="h-2 bg-secondary rounded-full overflow-hidden">
        <div
          className="h-full bg-primary rounded-full transition-all duration-500 ease-out"
          style={{ width: `${progress}%` }}
        />
      </div>
    </div>
  );
};

export default ProgressBar;
