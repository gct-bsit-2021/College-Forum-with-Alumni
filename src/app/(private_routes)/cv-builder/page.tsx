"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { ResumeForm } from "@/components/cv-builder/resume-form";
import { ResumePreview } from "@/components/cv-builder/resume-preview";
import { TemplateSelector } from "@/components/cv-builder/template-selector";
import { toast } from "sonner";
import { Download } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { useResumeStore, ResumeStore } from "@/lib/resume-store";
import { exportToPdf } from "@/lib/pdf-export";

export default function BuilderPage() {
  const [step, setStep] = useState(1);
  const [selectedTemplate, setSelectedTemplate] = useState("modern");
  const resumeData = useResumeStore((state: ResumeStore) => state.resumeData);
  const [isDownloading, setIsDownloading] = useState(false);

  // const handleSave = () => {
  //   toast.success("Resume saved successfully!");
  // };

  const handleDownload = async () => {
    setIsDownloading(true);
    try {
      // Generate a filename based on the user's name or a default
      const fileName = resumeData.personal.name
        ? `${resumeData.personal.name.replace(/\s+/g, "_")}_Resume`
        : "My_Resume";

      // Export the resume to PDF
      const success = await exportToPdf("resume-to-download", fileName);

      if (success) {
        toast.success("Resume downloaded successfully!");
      } else {
        throw new Error("Failed to generate PDF");
      }
    } catch (error) {
      console.error("Download error:", error);

      toast.error("Failed to download resume. Please try again.");
    } finally {
      setIsDownloading(false);
    }
  };

  const handleTemplateSelect = (template: string) => {
    setSelectedTemplate(template);
    handleNext();
  };

  const handleNext = () => {
    if (step < 3) {
      setStep(step + 1);
    }
  };

  const handleBack = () => {
    if (step > 1) {
      setStep(step - 1);
    }
  };

  return (
    <div className="min-h-screen flex flex-col mt-24 p-2">
      <main className="flex-1 container py-8">
        <div className="flex flex-col gap-8">
          <div className="flex justify-between items-center">
            <h1 className="text-3xl font-bold">Create Your Resume</h1>
            <div className="flex items-center gap-2">
              <div className="hidden sm:flex items-center gap-2 md:mr-5">
                <div
                  className={`h-2.5 w-2.5 rounded-full ${
                    step >= 1 ? "bg-primary" : "bg-muted"
                  }`}
                ></div>
                <span
                  className={
                    step === 1 ? "font-medium" : "text-muted-foreground"
                  }
                >
                  Template
                </span>
                <div className="h-px w-8 bg-border"></div>
                <div
                  className={`h-2.5 w-2.5 rounded-full ${
                    step >= 2 ? "bg-primary" : "bg-muted"
                  }`}
                ></div>
                <span
                  className={
                    step === 2 ? "font-medium" : "text-muted-foreground"
                  }
                >
                  Details
                </span>
                <div className="h-px w-8 bg-border"></div>
                <div
                  className={`h-2.5 w-2.5 rounded-full ${
                    step >= 3 ? "bg-primary" : "bg-muted"
                  }`}
                ></div>
                <span
                  className={
                    step === 3 ? "font-medium" : "text-muted-foreground"
                  }
                >
                  Preview
                </span>
              </div>
            </div>
          </div>

          <div className="grid lg:grid-cols-5 gap-8">
            <div className="lg:col-span-5 xl:col-span-3 h-full">
              <AnimatePresence mode="wait">
                {step === 1 && (
                  <motion.div
                    key="template"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 20 }}
                    transition={{ duration: 0.3 }}
                  >
                    <TemplateSelector
                      selectedTemplate={selectedTemplate}
                      onSelectTemplate={handleTemplateSelect}
                    />
                  </motion.div>
                )}
                {step === 2 && (
                  <motion.div
                    key="form"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 20 }}
                    transition={{ duration: 0.3 }}
                  >
                    <ResumeForm />
                  </motion.div>
                )}
                {step === 3 && (
                  <motion.div
                    key="preview"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 20 }}
                    transition={{ duration: 0.3 }}
                    className="flex flex-col gap-6"
                  >
                    <div className="bg-white rounded-lg shadow-lg border p-8">
                      <div id="resume-to-download">
                        <ResumePreview template={selectedTemplate} />
                      </div>
                    </div>
                    <div className="flex justify-center">
                      <Button onClick={handleDownload} disabled={isDownloading}>
                        <Download className="h-4 w-4 mr-2" />
                        {isDownloading
                          ? "Generating PDF..."
                          : "Download Resume"}
                      </Button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {step !== 3 && (
              <div className="hidden xl:block xl:col-span-2">
                <div className="sticky top-8">
                  <div className="bg-muted/50 rounded-lg p-4 border">
                    <h3 className="font-medium mb-2">Live Preview</h3>
                    <div className="bg-white rounded-lg shadow-sm border aspect-[3/4] overflow-hidden">
                      <ResumePreview template={selectedTemplate} />
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>

          <div className="flex justify-between mt-8">
            <Button
              variant="outline"
              onClick={handleBack}
              disabled={step === 1}
            >
              Back
            </Button>
            {step === 2 ? (
              <Button onClick={handleNext}>Preview Resume</Button>
            ) : step === 3 ? (
              <Button onClick={handleDownload} disabled={isDownloading}>
                <Download className="h-4 w-4 mr-2" />
                {isDownloading ? "Generating PDF..." : "Download Resume"}
              </Button>
            ) : null}
          </div>
        </div>
      </main>
    </div>
  );
}
