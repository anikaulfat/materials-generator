"use client";

import { parseArrayQuery } from "@/lib/utils";
import { useRouter, usePathname, useSearchParams } from "next/navigation";
import qs from "query-string";

export type OnboardingStep =
  | "set_language"
  | "set_material"
  | "set_audience"
  | "set_topic";

interface OnboardingSelections {
  language: string;
  material: string[];
  audience: string[];
  topic: string[];
}

export function useOnboarding() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const selections: OnboardingSelections = {
    language: searchParams.get("language") ?? "",
    material: parseArrayQuery(searchParams.get("material")),
    audience: parseArrayQuery(searchParams.get("audience")),
    topic: parseArrayQuery(searchParams.get("topic")),
  };

  const currentStep =
    (searchParams.get("step") as OnboardingStep) ?? "set_language";

  const order: OnboardingStep[] = [
    "set_language",
    "set_material",
    "set_audience",
    "set_topic",
  ];

  const buildUrl = (params: Record<string, string | string[] | undefined>) =>
    qs.stringifyUrl({ url: pathname, query: params }, { arrayFormat: "comma" });

  const updateUrl = (values: Record<string, string | string[] | undefined>) => {
    const current = qs.parse(searchParams.toString(), {
      arrayFormat: "comma",
    }) as Record<string, string | string[]>;

    const next = { ...current, ...values };

    Object.keys(next).forEach((key) => {
      const v = next[key];
      if (v === "" || v === undefined || (Array.isArray(v) && v.length === 0)) {
        delete next[key];
      }
    });

    router.push(buildUrl(next));
  };

  const setStep = (step: OnboardingStep) => updateUrl({ step });

  const nextStep = () => {
    const idx = order.indexOf(currentStep);
    if (idx < order.length - 1) setStep(order[idx + 1]);
  };

  const prevStep = () => {
    const idx = order.indexOf(currentStep);
    if (idx > 0) setStep(order[idx - 1]);
  };

  const updateSelection = (key: keyof OnboardingSelections, value: string) => {
    const current = selections[key];

    if (key === "language") {
      updateUrl({ [key]: value });
      return;
    }

    const arr = current as string[];
    let nextValue: string[];

    if (value === "all") {
      nextValue = ["all"];
    } else if (arr.includes(value)) {
      nextValue = arr.filter((v) => v !== value && v !== "all");
    } else {
      nextValue = [...arr.filter((v) => v !== "all"), value];
    }

    updateUrl({ [key]: nextValue });
  };

  const isStepComplete = (step: OnboardingStep) => {
    const map = {
      set_language: "language",
      set_material: "material",
      set_audience: "audience",
      set_topic: "topic",
    } as const;
    const key = map[step];
    const value = selections[key];
    return Array.isArray(value) ? value.length > 0 : Boolean(value);
  };

  const resetOnboarding = () => router.push(pathname);

  return {
    currentStep,
    selections,
    setStep,
    updateSelection,
    nextStep,
    prevStep,
    isStepComplete,
    order,
    resetOnboarding,
  };
}
