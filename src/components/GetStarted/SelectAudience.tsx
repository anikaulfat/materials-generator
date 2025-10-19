import { useOnboarding } from "@/store/useOnboarding";
import { Button } from "../ui/Button";
import { cn } from "@/lib/utils";
import CheckMarkIcon from "../ui/icons/check-mark-icon";

const audiences = [
  { value: "all", label: "All audiences" },
  { value: "rural_frontier_mountaiin", label: "Rural/Frontier/Mountain" },
  { value: "new_american", label: "New American" },
  { value: "asian", label: "Asian" },
  { value: "american_indian", label: "American Indian" },
  { value: "latine", label: "Latine" },
  { value: "black_african_american", label: "Black/African American" },
  { value: "LGBTQIA2S+", label: "LGBTQIA2S+" },
  { value: "youth", label: "Youth" },
  { value: "veterans", label: "Veterans" },
];

export default function SelectAudience() {
  const { selections, updateSelection } = useOnboarding();

  return (
    <div className="lg:pt-[100px] md:pt-[80px] pt-[50px]">
      <div className="flex flex-col items-center justify-center">
        <div className="flex flex-col md:mb-[32px] mb-[24px]">
          <h1 className="font-forma-dJRDisplay text-text-dark font-bold text-[24px] md:text-[48px] md:leading-[72px] leading-[32px] text-center">
            Select an Audience
          </h1>
          <p className="md:mt-[12px] mt-[10px] font-arial text-text-light lg:text-[20px] md:leading-[140%] leading-[20px] text-[16px] text-center">
            Select all that apply
          </p>
        </div>

        <div className="max-w-[848px] w-full mx-auto">
          <div className="flex md:gap-[32px_20px] gap-[16px] sm:justify-center sm:items-center flex-wrap sm:flex-row flex-col w-full">
            {audiences.map((audience) => (
              <Button
                key={audience.value}
                variant="outline"
                className={cn(
                  "font-medium gap-[10px] p-[16px_28px] max-sm:justify-start !h-[56]",
                  selections.audience.includes(audience.value)
                    ? "bg-mat-gen-primary text-white"
                    : ""
                )}
                onClick={() => updateSelection("audience", audience.value)}
              >
                <div
                  className={cn(
                    "w-5 h-5 flex items-center justify-center rounded-md border-[1.5px]",
                    "transition-colors duration-200 ease-in-out",
                    selections.audience.includes(audience.value)
                      ? "border-white"
                      : "border-mat-gen-primary"
                  )}
                >
                  <CheckMarkIcon
                    className={cn(
                      "w-[10px] h-[8px] transition-all duration-200 text-center stroke-white",
                      selections.audience.includes(audience.value)
                        ? "opacity-100 scale-100"
                        : "opacity-0 scale-0"
                    )}
                  />
                </div>
                {audience.label}
              </Button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
