"use client";

import { OnboardingStep, useOnboarding } from "@/store/useOnboarding";
import { cn } from "@/lib/utils";

const DynamicTabBar = () => {
  const items: { label: string; value: OnboardingStep }[] = [
    { label: "Language", value: "set_language" },
    { label: "Select Material", value: "set_material" },
    { label: "Select an Audience", value: "set_audience" },
    { label: "Select Topic", value: "set_topic" },
  ];
  const { currentStep, setStep, isStepComplete } = useOnboarding();

  const findIndex = items.findIndex((v) => v.value == currentStep) + 1;

  return (
    <div className="md:h-[56px] w-full h-[50px] bg-[#FFFFFF] rounded-[8px] border border-mat-gen-primary">
      <div className="p-[4px_5px] flex justify-between items-center w-full">
        {items.map((item, index) => (
          <button
            key={index}
            className={cn(
              "w-full h-[40px] md:h-[46px] rounded-[8px] text-mat-gen-primary font-forma-dJRDisplay font-medium text-[12px] md:text-[20px] md:leading-[24px] leading-[120%] px-[16px] transition-all duration-200",
              currentStep === item.value
                ? "bg-[#3A64A3] text-white shadow-dynamic-buttonshadow"
                : "bg-transparent",
              isStepComplete(currentStep) &&
                index == findIndex &&
                "cursor-pointer"
            )}
            onClick={() => {
              if (isStepComplete(currentStep) && index == findIndex) {
                setStep(item.value);
              }
            }}
          >
            {item.label}
          </button>
        ))}
      </div>
    </div>
  );
};

export default DynamicTabBar;
