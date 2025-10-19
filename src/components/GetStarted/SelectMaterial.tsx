import { cn } from "@/lib/utils";
import { useOnboarding } from "@/store/useOnboarding";
import { Button } from "../ui/Button";
import CheckMarkIcon from "../ui/icons/check-mark-icon";

const materialTypes = [
  { value: "all", label: "All Materials" },
  { value: "social_media", label: "Social Media" },
  { value: "desk_guide", label: "Desk Guide" },
  { value: "posters", label: "Posters" },
  { value: "rack_cards", label: "Rack Cards" },
  { value: "zoom_backgrounds", label: "Zoom Backgrounds" },
  { value: "radio_ads", label: "Radio Ads" },
  { value: "palm_cards", label: "Palm Cards" },
];

export default function SelectMaterial() {
  const { selections, updateSelection } = useOnboarding();

  return (
    <div className="lg:pt-[100px] md:pt-[80px] pt-[50px]">
      <div className="max-w-[856px] w-full mx-auto flex flex-col items-center">
        <div className="max-w-[645px] w-full mx-auto">
          <h1 className="font-forma-dJRDisplay text-text-dark font-bold text-[24px] md:text-[48px] md:leading-[72px] leading-[32px] text-center">
            What type of material would you like to start with?
          </h1>
          <p className="md:mt-[12px] mt-[10px] font-arial text-text-light lg:text-[20px] md:leading-[140%] leading-[20px] text-[16px] text-center">
            Select all that apply
          </p>
        </div>
        <div className="mt-[32px] flex sm:flex-row flex-col flex-wrap md:gap-[32px_20px] gap-[16px] sm:justify-center w-full">
          {materialTypes.map((type) => (
            <Button
              variant="outline"
              key={type.value}
              className={cn(
                "font-medium gap-[10px] p-[16px_28px] max-sm:justify-start !h-[56]",
                selections.material.includes(type.value)
                  ? "bg-mat-gen-primary text-white"
                  : ""
              )}
              onClick={() => updateSelection("material", type.value)}
            >
              <div
                className={cn(
                  "w-5 h-5 flex items-center justify-center rounded-md border-[1.5px]",
                  "transition-colors duration-200 ease-in-out",
                  selections.material.includes(type.value)
                    ? "border-white"
                    : "border-mat-gen-primary"
                )}
              >
                <CheckMarkIcon
                  className={cn(
                    "w-[10px] h-[8px] transition-all duration-200 text-center stroke-white",
                    selections.material.includes(type.value)
                      ? "opacity-100 scale-100"
                      : "opacity-0 scale-0"
                  )}
                />
              </div>
              {type.label}
            </Button>
          ))}
        </div>
      </div>
    </div>
  );
}
