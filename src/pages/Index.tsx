import JobApplicationForm from "@/components/form/JobApplicationForm";

const Index = () => {
  return (
    <main className="min-h-screen bg-background py-8 px-4 sm:py-12">
      <div className="max-w-2xl mx-auto">
        <header className="text-center mb-8">
          <h1 className="text-2xl sm:text-3xl font-bold text-foreground">
            Job Application
          </h1>
          <p className="text-muted-foreground mt-2">
            Complete all steps to submit your application
          </p>
        </header>

        <JobApplicationForm />
      </div>
    </main>
  );
};

export default Index;
