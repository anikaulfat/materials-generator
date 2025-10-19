"use client";

import { useAuthModal } from "@/store/useAuthModal";
import { Button } from "../ui/Button";
import AnsQus from "../ui/icons/ans-qus-icon";
import CheckListIcon from "../ui/icons/check-list-icon";
import Customize from "../ui/icons/customize-icon";
import SaveDownPrint from "../ui/icons/save-down-print";

const worksSteps = [
  {
    text: "Answer questions about your target audience to build an outreach strategy.",
    icon: <AnsQus />,
  },
  {
    text: "Select from recommended, tested messages for posters, videos, social media and more.",
    icon: <CheckListIcon />,
  },
  {
    text: "Customize your material with your logo and contact information.",
    icon: <Customize />,
  },
  {
    text: "Save, download, print and share your materials.",
    icon: <SaveDownPrint />,
  },
];

const HowItWorks = () => {
  const { openModal } = useAuthModal();

  return (
    <section>
      <div className="lg:p-[130px_20px] md:p-[90px_20px] p-[60px_20px]">
        <div className="bg-gray-200 lg:p-[60px] md:p-[40px] p-[40px_20px] max-w-[1240px] mx-auto lg:rounded-[54px] md:rounded-[32px] rounded-[20px]">
          <div className="flex lg:items-center lg:flex-row flex-col justify-between gap-[16px]">
            <h3 className="md:text-[48px] text-[40px] md:leading-[72px] leading-[130%] md:font-bold font-medium font-forma-dJRDisplay text-mat-gen-primary max-md:text-center">
              How It Works
            </h3>
            <p className="md:max-w-[482px] text-mat-gen-primary font-normal md:text-[20px] text-[16px] md:leading-[140%] leading-[133%] max-md:text-center max-md:px-[10px]">
              From strategy to sharing—create and customize your outreach
              materials with ease.
            </p>
          </div>

          <div className="lg:mt-[90px] md:mt-[60px] mt-[40px]">
            <div className="grid grid-cols-1  md:grid-cols-2 xl:grid-cols-4 gap-[24px]">
              {/* Steps */}
              {worksSteps.map((step, index) => (
                <div
                  key={index}
                  className="h-[294px] p-[44px_20px] rounded-[32px] flex flex-col items-center justify-start gap-[32px] border-[#758BB0] border rounded-bl-none"
                >
                  <span>{step.icon}</span>
                  <p className="text-[18px] leading-[1.167] text-mat-gen-primary-dark text-center font-normal font-arial">
                    {step.text}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="flex items-center justify-center md:mt-[60px] mt-[40px]">
            <Button
              className="md:h-[54px] h-[50px] w-[154px]"
              variant="outline"
              onClick={() => openModal("starter")}
            >
              Get Started
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
