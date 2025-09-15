export interface FormData {
  name: string;
  field: string;
  experience: string;
  goals: string;
  currentSkills: string;
}

export interface GuidanceFormProps {
  form: FormData;
  currentStep: number;
  isLoading: boolean;
  step3Interacted: boolean;
  onInputChange: (name: string, value: string) => void;
  onSubmit: (e: React.FormEvent) => void;
  onNextStep: () => void;
  onPrevStep: () => void;
  isStepComplete: (step: number) => boolean;
  setStep3Interacted: (value: boolean) => void;
}
export interface ResultsHeaderProps {
  form: FormData;
  matchedGuidance: GuidanceData | undefined;
}

export interface GuidanceResultsProps {
  form: FormData;
  matchedGuidance: GuidanceData | undefined;
  onReset: () => void;
}

export interface GuidanceData {
  field: string;
  icon: React.ElementType;
  color: string;
  guidance: string;
  skills: string[];
  timeToMaster: string;
  difficulty: "Beginner" | "Intermediate" | "Advanced";
  careerPaths: string[];
  resources: { title: string; type: string }[];
  marketDemand: number;
  salaryRange: string;
  keyAdvice: string[];
}