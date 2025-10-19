import { useOnboarding } from "@/store/useOnboarding";
import { cn } from "@/lib/utils";
import { Button } from "../ui/Button";
import CheckMarkIcon from "../ui/icons/check-mark-icon";

const topics = [
  { value: "all", label: "All Topic" },
  { value: "how_988_works", label: "How 988 Works" },
  { value: "sharing_988", label: "Sharing 988" },
  { value: "general_988_info", label: "General 988 Info" },
];

export default function SelectTopic() {
  const { selections, updateSelection } = useOnboarding();

  return (
    <div className="lg:pt-[100px] md:pt-[80px] pt-[50px]">
      <h1 className="font-forma-dJRDisplay text-text-dark font-bold text-[24px] md:text-[48px] md:leading-[72px] leading-[32px] text-center">
        Select a topic For your materials
      </h1>
      <p className="md:mt-[12px] mt-[10px] font-arial text-text-light lg:text-[20px] md:leading-[140%] leading-[20px] text-[16px] text-center">
        Select all that apply
      </p>
      <div className="md:mt-[32px] mt-[24px] max-w-[600px] w-full mx-auto">
        <div className="flex md:gap-[32px_20px] gap-[16px] sm:justify-center sm:items-center flex-wrap sm:flex-row flex-col w-full">
          {topics.map((topic) => (
            <Button
              key={topic.value}
              variant="outline"
              onClick={() => updateSelection("topic", topic.value)}
              className={cn(
                "font-medium gap-[10px] p-[16px_28px] max-sm:justify-start !h-[56]",
                selections.topic.includes(topic.value)
                  ? "bg-mat-gen-primary text-white"
                  : ""
              )}
            >
              <div
                className={cn(
                  "w-5 h-5 flex items-center justify-center rounded-md border-[1.5px]",
                  "transition-colors duration-200 ease-in-out",
                  selections.topic.includes(topic.value)
                    ? "border-white"
                    : "border-mat-gen-primary"
                )}
              >
                <CheckMarkIcon
                  className={cn(
                    "w-[10px] h-[8px] transition-all duration-200 text-center stroke-white",
                    selections.topic.includes(topic.value)
                      ? "opacity-100 scale-100"
                      : "opacity-0 scale-0"
                  )}
                />
              </div>
              {topic.label}
            </Button>
          ))}
        </div>
      </div>
    </div>
  );
}
