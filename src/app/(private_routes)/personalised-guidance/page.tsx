"use client";
import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import {
  Target,
  TrendingUp,
  BookOpen,
  Star,
  Clock,
  CheckCircle,
  ArrowRight,
  Lightbulb,
  Users,
  Award,
  Zap,
  RefreshCcw,
  Sparkles,
} from "lucide-react";
import {
  GuidanceFormProps,
  GuidanceResultsProps,
  ResultsHeaderProps,
} from "@/lib/types";
import {
  experienceLevels,
  guidanceData,
} from "@/data/personalised-guidance-data";

// Page Header
const PageHeader = () => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.6 }}
    className="text-center mb-12"
  >
    <div className="flex items-center justify-center mb-4">
      <div className="p-3 rounded-full bg-gradient-to-r from-primaryColor to-primaryHover text-white">
        <Target className="h-8 w-8" />
      </div>
    </div>
    <h1 className="text-4xl font-bold text-gray-900 mb-4">
      Personalised Career Guidance
    </h1>
    <p className="text-xl text-gray-600 max-w-2xl mx-auto">
      Get personalised recommendations tailored to your experience level, goals,
      and preferred career path.
    </p>
  </motion.div>
);

// Multi-step Form

const GuidanceForm = ({
  form,
  currentStep,
  isLoading,
  step3Interacted,
  onInputChange,
  onSubmit,
  onNextStep,
  onPrevStep,
  isStepComplete,
  setStep3Interacted,
}: GuidanceFormProps) => (
  <motion.div
    key="form"
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    exit={{ opacity: 0 }}
    className="max-w-2xl mx-auto"
  >
    <Card className="shadow-xl border-0 bg-white/80 backdrop-blur">
      <CardHeader className="text-center pb-6">
        <CardTitle className="text-2xl">Let&apos;s Create Your Path</CardTitle>
        <CardDescription>
          Tell us about yourself to receive personalised guidance
        </CardDescription>

        {/* Progress Bar */}
        <div className="mt-6">
          <div className="flex justify-between text-sm text-gray-500 mb-2">
            <span>Step {currentStep} of 3</span>
            <span>{Math.round((currentStep / 3) * 100)}% Complete</span>
          </div>
          <Progress value={(currentStep / 3) * 100} className="h-2" />
        </div>
      </CardHeader>

      <CardContent>
        <form onSubmit={onSubmit} className="space-y-6">
          <AnimatePresence mode="wait">
            {currentStep === 1 && (
              <motion.div
                key="step1"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-4"
              >
                <div className="space-y-2">
                  <Label htmlFor="name" className="text-base font-medium">
                    What&apos;s your name?
                  </Label>
                  <Input
                    id="name"
                    value={form.name}
                    onChange={(e) => onInputChange("name", e.target.value)}
                    placeholder="Enter your full name"
                    className="text-base"
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="field" className="text-base font-medium">
                    Which field interests you most?
                  </Label>
                  <Select
                    value={form.field}
                    onValueChange={(value) => onInputChange("field", value)}
                    required
                  >
                    <SelectTrigger className="text-base">
                      <SelectValue placeholder="Select your field of interest" />
                    </SelectTrigger>
                    <SelectContent>
                      {guidanceData.map((g) => (
                        <SelectItem key={g.field} value={g.field}>
                          <div className="flex items-center gap-2">
                            <g.icon className="h-4 w-4" />
                            {g.field}
                          </div>
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </motion.div>
            )}

            {currentStep === 2 && (
              <motion.div
                key="step2"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-4"
              >
                <div className="space-y-2">
                  <Label htmlFor="experience" className="text-base font-medium">
                    How much experience do you have?
                  </Label>
                  <Select
                    value={form.experience}
                    onValueChange={(value) =>
                      onInputChange("experience", value)
                    }
                    required
                  >
                    <SelectTrigger className="text-base">
                      <SelectValue placeholder="Select your experience level" />
                    </SelectTrigger>
                    <SelectContent>
                      {experienceLevels.map((level) => (
                        <SelectItem key={level.value} value={level.value}>
                          {level.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label
                    htmlFor="currentSkills"
                    className="text-base font-medium"
                  >
                    What skills do you currently have? (Optional)
                  </Label>
                  <Textarea
                    id="currentSkills"
                    value={form.currentSkills}
                    onChange={(e) =>
                      onInputChange("currentSkills", e.target.value)
                    }
                    placeholder="List any relevant skills, tools, or technologies you know..."
                    className="text-base min-h-[100px]"
                  />
                </div>
              </motion.div>
            )}

            {currentStep === 3 && (
              <motion.div
                key="step3"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-4"
              >
                <div className="space-y-2">
                  <Label htmlFor="goals" className="text-base font-medium">
                    What are your career goals? (Optional)
                  </Label>
                  <Textarea
                    id="goals"
                    value={form.goals}
                    onChange={(e) => onInputChange("goals", e.target.value)}
                    placeholder="Describe what you want to achieve in your career..."
                    className="text-base min-h-[120px]"
                  />
                </div>

                {form.field && (
                  <div className="p-4 bg-gradient-to-r from-blue-50 to-purple-50 rounded-lg border">
                    <h4 className="font-medium text-gray-900 mb-2">Preview</h4>
                    <div className="text-sm text-gray-600 space-y-1">
                      <p>
                        <strong>Name:</strong> {form.name}
                      </p>
                      <p>
                        <strong>Field:</strong> {form.field}
                      </p>
                      <p>
                        <strong>Experience:</strong>{" "}
                        {
                          experienceLevels.find(
                            (l) => l.value === form.experience
                          )?.label
                        }
                      </p>
                    </div>
                  </div>
                )}

                {!step3Interacted && (
                  <div className="text-center py-4">
                    <p className="text-sm text-gray-600 mb-3">
                      You can add your career goals above or proceed directly to
                      get your guidance.
                    </p>
                    <Button
                      type="button"
                      variant="outline"
                      onClick={() => setStep3Interacted(true)}
                      className="px-6 border-primaryColor text-primaryColor hover:bg-primaryColor hover:text-white"
                    >
                      I&apos;m Ready to Get My Guidance
                    </Button>
                  </div>
                )}
              </motion.div>
            )}
          </AnimatePresence>

          <div className="flex justify-between pt-6">
            <Button
              type="button"
              variant="outline"
              onClick={onPrevStep}
              disabled={currentStep === 1}
              className="px-6"
            >
              Previous
            </Button>

            {currentStep < 3 ? (
              <Button
                type="button"
                onClick={onNextStep}
                disabled={!isStepComplete(currentStep)}
                className="px-6 bg-primaryColor hover:bg-primaryHover text-white"
              >
                Next <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            ) : (
              <Button
                type="submit"
                disabled={isLoading || !isStepComplete(currentStep)}
                className="px-8 bg-gradient-to-r from-primaryColor to-primaryHover text-white"
              >
                {isLoading ? (
                  <>
                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                    Generating...
                  </>
                ) : (
                  <>
                    Get My Guidance <Sparkles className="ml-2 h-4 w-4" />
                  </>
                )}
              </Button>
            )}
          </div>
        </form>
      </CardContent>
    </Card>
  </motion.div>
);

// Results Header

const ResultsHeader = ({ form, matchedGuidance }: ResultsHeaderProps) => {
  const IconComponent = matchedGuidance?.icon || Lightbulb;

  return (
    <Card className="shadow-xl border-0 bg-gradient-to-r from-primaryColor to-primaryHover text-white overflow-hidden relative">
      <div className="absolute inset-0 bg-black/10"></div>
      <CardContent className="p-8 relative z-10">
        <div className="flex items-center gap-4 mb-4">
          <div className="p-3 bg-white/20 rounded-full">
            <IconComponent className="h-8 w-8" />
          </div>
          <div>
            <h2 className="text-3xl font-bold">Welcome, {form.name}! 🎉</h2>
            <p className="text-lg opacity-90">
              Your personalised {form.field} career roadmap is ready
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
          <div className="bg-white/10 rounded-lg p-4">
            <div className="flex items-center gap-2 mb-2">
              <Clock className="h-5 w-5" />
              <span className="font-medium">Time to Master</span>
            </div>
            <p className="text-xl font-bold">{matchedGuidance?.timeToMaster}</p>
          </div>
          <div className="bg-white/10 rounded-lg p-4">
            <div className="flex items-center gap-2 mb-2">
              <TrendingUp className="h-5 w-5" />
              <span className="font-medium">Market Demand</span>
            </div>
            <p className="text-xl font-bold">
              {matchedGuidance?.marketDemand}%
            </p>
          </div>
          <div className="bg-white/10 rounded-lg p-4">
            <div className="flex items-center gap-2 mb-2">
              <Award className="h-5 w-5" />
              <span className="font-medium">Salary Range</span>
            </div>
            <p className="text-xl font-bold">{matchedGuidance?.salaryRange}</p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

// Component 4: Guidance Results

const GuidanceResults = ({
  form,
  matchedGuidance,
  onReset,
}: GuidanceResultsProps) => (
  <motion.div
    key="results"
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.6 }}
    className="space-y-8"
  >
    {/* Header */}
    <ResultsHeader form={form} matchedGuidance={matchedGuidance} />

    {/* Main Guidance */}
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
      <Card className="shadow-lg">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Lightbulb className="h-5 w-5 text-primaryColor" />
            Core Guidance
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-gray-700 text-lg leading-relaxed mb-4">
            {matchedGuidance?.guidance}
          </p>
          <Badge
            variant={
              matchedGuidance?.difficulty === "Beginner"
                ? "secondary"
                : matchedGuidance?.difficulty === "Intermediate"
                ? "default"
                : "destructive"
            }
            className="text-sm"
          >
            {matchedGuidance?.difficulty} Level
          </Badge>
        </CardContent>
      </Card>

      <Card className="shadow-lg">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Zap className="h-5 w-5 text-primaryColor" />
            Essential Skills
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 gap-2">
            {matchedGuidance?.skills.map((skill, index) => (
              <motion.div
                key={skill}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
                className="flex items-center gap-2 p-2 bg-gray-50 rounded-lg"
              >
                <CheckCircle className="h-4 w-4 text-green-500" />
                <span className="font-medium">{skill}</span>
              </motion.div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>

    {/* Career Paths */}
    <Card className="shadow-lg">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Users className="h-5 w-5 text-primaryColor" />
          Career Paths
        </CardTitle>
        <CardDescription>
          Potential roles you can pursue in {form.field}
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
          {matchedGuidance?.careerPaths.map((path, index) => (
            <motion.div
              key={path}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="p-4 border rounded-lg hover:shadow-md transition-shadow bg-gradient-to-br from-gray-50 to-white"
            >
              <h4 className="font-semibold text-gray-900">{path}</h4>
            </motion.div>
          ))}
        </div>
      </CardContent>
    </Card>

    {/* Key Advice */}
    <Card className="shadow-lg">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Star className="h-5 w-5 text-primaryColor" />
          Key Success Tips
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          {matchedGuidance?.keyAdvice.map((advice, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.15 }}
              className="flex items-start gap-3 p-3 bg-gradient-to-r from-blue-50 to-purple-50 rounded-lg"
            >
              <div className="flex-shrink-0 w-6 h-6 bg-primaryColor text-white rounded-full flex items-center justify-center text-sm font-bold">
                {index + 1}
              </div>
              <p className="text-gray-700">{advice}</p>
            </motion.div>
          ))}
        </div>
      </CardContent>
    </Card>

    {/* Resources */}
    <Card className="shadow-lg">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <BookOpen className="h-5 w-5 text-primaryColor" />
          Recommended Resources
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {matchedGuidance?.resources.map((resource, index) => (
            <motion.div
              key={resource.title}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.1 }}
              className="p-4 border rounded-lg hover:shadow-md transition-all hover:border-primaryColor"
            >
              <h4 className="font-semibold text-gray-900">{resource.title}</h4>
              <Badge variant="outline" className="mt-2">
                {resource.type}
              </Badge>
            </motion.div>
          ))}
        </div>
      </CardContent>
    </Card>

    {/* Action Button */}
    <div className="text-center">
      <Button
        onClick={onReset}
        variant="outline"
        size="lg"
        className="px-8 border-primaryColor text-primaryColor hover:bg-primaryColor hover:text-white"
      >
        <RefreshCcw className="mr-2 h-5 w-5" />
        Get New Guidance
      </Button>
    </div>
  </motion.div>
);

export default function PersonalisedGuidancePage() {
  const [form, setForm] = useState({
    name: "",
    field: "",
    experience: "",
    goals: "",
    currentSkills: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [currentStep, setCurrentStep] = useState(1);
  const [step3Interacted, setStep3Interacted] = useState(false);

  const handleInputChange = (name: string, value: string) => {
    setForm({ ...form, [name]: value });
    // Track interaction on step 3
    if (currentStep === 3) {
      setStep3Interacted(true);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1500));

    setIsLoading(false);
    setSubmitted(true);
  };

  const resetForm = () => {
    setForm({
      name: "",
      field: "",
      experience: "",
      goals: "",
      currentSkills: "",
    });
    setSubmitted(false);
    setCurrentStep(1);
    setStep3Interacted(false);
  };

  const matchedGuidance = guidanceData.find((g) => g.field === form.field);

  const nextStep = () => {
    if (currentStep < 3) {
      setCurrentStep(currentStep + 1);
      // Reset step 3 interaction when entering step 3
      if (currentStep === 2) {
        setStep3Interacted(false);
      }
    }
  };

  const prevStep = () => {
    if (currentStep > 1) setCurrentStep(currentStep - 1);
  };

  const isStepComplete = (step: number) => {
    switch (step) {
      case 1:
        return !!(form.name && form.field);
      case 2:
        return !!form.experience;
      case 3:
        return step3Interacted; // Require user interaction on step 3
      default:
        return false;
    }
  };

  return (
    <div className="mt-16 min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-100 py-12 px-4">
      <div className="max-w-4xl mx-auto">
        <PageHeader />

        <AnimatePresence mode="wait">
          {!submitted ? (
            <GuidanceForm
              form={form}
              currentStep={currentStep}
              isLoading={isLoading}
              step3Interacted={step3Interacted}
              onInputChange={handleInputChange}
              onSubmit={handleSubmit}
              onNextStep={nextStep}
              onPrevStep={prevStep}
              isStepComplete={isStepComplete}
              setStep3Interacted={setStep3Interacted}
            />
          ) : (
            <GuidanceResults
              form={form}
              matchedGuidance={matchedGuidance}
              onReset={resetForm}
            />
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
