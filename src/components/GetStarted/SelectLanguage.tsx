import { useOnboarding } from "@/store/useOnboarding";
import { cn } from "@/lib/utils";
import CheckMarkIcon from "../ui/icons/check-mark-icon";

const languageOptions = [
  { value: "all", label: "All Languages" },
  { value: "english", label: "English" },
  { value: "spanish", label: "Spanish" },
];

export default function SelectLanguage() {
  const { selections, updateSelection } = useOnboarding();

  return (
    <div className="lg:pt-[100px] md:pt-[80px] pt-[50px]">
      <div className="flex flex-col items-center max-w-[554px] mx-auto">
        <h1 className="font-forma-dJRDisplay text-text-dark font-bold text-[24px] md:text-[48px] md:leading-[72px] leading-[32px] text-center">
          Select Language
        </h1>
        <p className="md:mt-[12px] mt-[10px] font-arial text-text-light lg:text-[20px] md:leading-[140%] leading-[20px] text-[16px] text-center">
          What language(s) would you like your materials to be in?
        </p>
        <div className="md:mt-[32px] mt-[24px] flex md:gap-[20px] gap-[16px] w-full justify-center flex-col md:flex-row">
          {languageOptions.map((lang) => (
            <button
              key={lang.value}
              onClick={() => updateSelection("language", lang.value)}
              className={cn(
                "group flex items-center p-[16px_28px] rounded-[12px] border",
                "transition-all duration-300 ease-in-out w-auto h-[56px] cursor-pointer",
                selections.language === lang.value
                  ? "bg-mat-gen-primary border-mat-gen-primary text-white"
                  : "border-mat-gen-primary text-mat-gen-primary"
              )}
            >
              <div
                className={cn(
                  "w-5 h-5 flex items-center justify-center rounded-md border-[1.5px]",
                  "transition-colors duration-200 ease-in-out",
                  selections.language === lang.value
                    ? "border-white"
                    : "border-mat-gen-primary"
                )}
              >
                <CheckMarkIcon
                  className={cn(
                    "w-[10px] h-[8px] transition-all duration-200 text-center stroke-white",
                    selections.language === lang.value
                      ? "opacity-100 scale-100"
                      : "opacity-0 scale-0"
                  )}
                />
              </div>
              <span className="ml-[10px] inline-block font-forma-dJRDisplay font-medium text-[20px] leading-[24px]">
                {lang.label}
              </span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
