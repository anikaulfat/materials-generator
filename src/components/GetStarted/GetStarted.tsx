"use client";

import { useOnboarding } from "@/store/useOnboarding";
import { Button } from "../ui/Button";
import BackLeftIcon from "../ui/icons/back-left-icon";
import SelectAudience from "./SelectAudience";
import SelectLanguage from "./SelectLanguage";
import SelectMaterial from "./SelectMaterial";
import SelectTopic from "./SelectTopic";
// import LeftArrow from "../icons/LeftArrow";
import { useRouter } from "next/navigation";
import qs from "query-string";
import DynamicTabBar from "../ui/DynamicTabBar";
import { cn } from "@/lib/utils";

export default function GetStarted() {
  const { currentStep, nextStep, prevStep, isStepComplete, order, selections } =
    useOnboarding();

  const renderStep = () => {
    switch (currentStep) {
      case "set_language":
        return <SelectLanguage />;
      case "set_material":
        return <SelectMaterial />;
      case "set_audience":
        return <SelectAudience />;
      case "set_topic":
        return <SelectTopic />;
      default:
        return <SelectLanguage />;
    }
  };

  const currentIndex = order.indexOf(currentStep);

  const router = useRouter();

  const handleSubmit = () => {
    router.push(
      qs.stringifyUrl(
        { url: "/assets", query: { ...selections } },
        { arrayFormat: "comma" }
      )
    );
  };

  return (
    <>
      <div className="max-w-[1255px] mx-auto px-[20px] min-h-[calc(100svh-78px)] flex flex-col lg:pt-[100px] md:pt-[60px] pt-[40px] h-full">
        <div className="flex-1 max-w-[955px] w-full mx-auto">
          <div className="flex flex-col items-center gap-[16px]">
            <h3 className="md:font-medium font-bold md:text-[32px] text-[24px] md:leading-[48px] leading-[32px] text-text-primary text-center">
              0{currentIndex + 1}/04
            </h3>
            <DynamicTabBar />
          </div>
          {renderStep()}
        </div>
        <div className="flex flex-col-reverse lg:flex-row items-center justify-between lg:my-[80px] md:my-[60px] my-[40px]">
          <Button
            variant="outline"
            onClick={prevStep}
            disabled={currentStep === "set_language"}
            className={cn(
              "!p-0 !h-auto border-none",
              currentStep === "set_language" && "!opacity-0"
            )}
          >
            <span className="mr-[10]">
              <BackLeftIcon />
            </span>
            Back
          </Button>

          <Button
            className="w-auto lg:max-w-[151px] min-w-[335px] mb-[16px] lg:mb-0"
            onClick={currentStep !== "set_topic" ? nextStep : handleSubmit}
            disabled={!isStepComplete(currentStep)}
          >
            {currentStep !== "set_topic" ? "Next" : "Start"}
          </Button>
        </div>
      </div>
    </>
  );
}
