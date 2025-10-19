"use client";

import { createContext, useContext, useState, type ReactNode } from "react";

// Define the types for our context
export type OnboardingStep =
  | "set_language"
  | "set_material"
  | "set_audience"
  | "set_topic"
  | "select_assets";

interface OnboardingSelections {
  language: string;
  material: string[];
  audience: string[];
  topic: string[];
}

interface OnboardingContextType {
  currentStep: OnboardingStep;
  selections: OnboardingSelections;
  setStep: (step: OnboardingStep) => void;
  updateSelection: (key: keyof OnboardingSelections, value: string) => void;
  nextStep: () => void;
  prevStep: () => void;
  isStepComplete: (step: OnboardingStep) => boolean;
}

// Create the context with a default value
const OnboardingContext = createContext<OnboardingContextType | undefined>(
  undefined
);

// Step order for navigation
export const STEP_ORDER: OnboardingStep[] = [
  "set_language",
  "set_material",
  "set_audience",
  "set_topic",
  "select_assets",
];

const stepToSelectionKey: Record<
  Exclude<OnboardingStep, "select_assets">,
  keyof OnboardingSelections
> = {
  set_language: "language",
  set_material: "material",
  set_audience: "audience",
  set_topic: "topic",
};

export function OnboardingProvider({ children }: { children: ReactNode }) {
  const [currentStep, setCurrentStep] =
    useState<OnboardingStep>("set_language");
  const [selections, setSelections] = useState<OnboardingSelections>({
    language: "",
    material: [],
    audience: [],
    topic: [],
  });

  const setStep = (step: OnboardingStep) => {
    setCurrentStep(step);
  };

  const updateSelection = (key: keyof OnboardingSelections, value: string) => {
    setSelections((prev) => {
      if (key === "language") {
        return { ...prev, [key]: value };
      }

      const currentValues = prev[key] as string[];
      const updatedValues = currentValues.includes(value)
        ? currentValues.filter((v) => v !== value)
        : [...currentValues, value];

      return { ...prev, [key]: updatedValues };
    });
  };

  const nextStep = () => {
    const currentIndex = STEP_ORDER.indexOf(currentStep);
    if (currentIndex < STEP_ORDER.length - 1) {
      setCurrentStep(STEP_ORDER[currentIndex + 1]);
    }
  };

  const prevStep = () => {
    const currentIndex = STEP_ORDER.indexOf(currentStep);
    if (currentIndex > 0) {
      setCurrentStep(STEP_ORDER[currentIndex - 1]);
    }
  };

  const isStepComplete = (step: OnboardingStep): boolean => {
    if (step === "select_assets") return true;
    const key = stepToSelectionKey[step];

    return Array.isArray(selections[key])
      ? selections[key].length > 0
      : !!selections[key];
  };

  return (
    <OnboardingContext.Provider
      value={{
        currentStep,
        selections,
        setStep,
        updateSelection,
        nextStep,
        prevStep,
        isStepComplete,
      }}
    >
      {children}
    </OnboardingContext.Provider>
  );
}

export function useOnboarding() {
  const context = useContext(OnboardingContext);
  if (context === undefined) {
    throw new Error("useOnboarding must be used within an OnboardingProvider");
  }
  return context;
}
