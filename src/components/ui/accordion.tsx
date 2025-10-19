"use client";

import { cn } from "@/lib/utils";
import React, {
  createContext,
  ReactNode,
  useContext,
  useRef,
  useState,
} from "react";
// import ArrowDown from "../icons/arrow-down";

interface AccordionProps {
  type?: "single" | "multiple";
  collapsible?: boolean;
  onValueChange?: (value: string | null) => void;
  children: ReactNode;
  className?: string;
}

interface AccordionItemProps {
  value: string;
  children: ReactNode;
  className?: string;
}

interface AccordionTriggerProps {
  className?: string;
  children: ReactNode;
}

interface AccordionContentProps {
  children: ReactNode;
  className?: string;
}

interface AccordionContextType {
  openItems: string[] | string | null;
  toggleItem: (value: string) => void;
  type: "single" | "multiple";
  collapsible: boolean;
}

const AccordionContext = createContext<AccordionContextType | null>(null);

// Accordion Component
export const Accordion: React.FC<AccordionProps> = ({
  type = "single",
  collapsible = false,
  onValueChange,
  children,
  className,
}) => {
  const [openItems, setOpenItems] = useState<string | string[] | null>(
    type === "single" ? null : []
  );

  const toggleItem = (value: string) => {
    if (type === "single") {
      setOpenItems((prev) => {
        const newValue = prev === value ? (collapsible ? null : prev) : value;
        if (onValueChange) {
          onValueChange(newValue);
        }
        return newValue;
      });
    } else {
      setOpenItems((prev) =>
        Array.isArray(prev)
          ? prev.includes(value)
            ? prev.filter((item) => item !== value)
            : [...prev, value]
          : [value]
      );
    }
  };

  return (
    <AccordionContext.Provider
      value={{ openItems, toggleItem, type, collapsible }}
    >
      <div
        className={cn(
          "w-full accordion-wrapper flex flex-col gap-3",
          className
        )}
      >
        {children}
      </div>
    </AccordionContext.Provider>
  );
};

// AccordionItem Component
export const AccordionItem: React.FC<AccordionItemProps> = ({
  value,
  children,
  className,
}) => {
  const context = useContext(AccordionContext);
  if (!context) {
    throw new Error("AccordionItem must be used within an Accordion");
  }

  const { openItems, type } = context;
  const isOpen =
    type === "single"
      ? openItems === value
      : Array.isArray(openItems) && openItems.includes(value);

  return (
    <div
      data-state={isOpen ? "open" : "closed"}
      data-value={value}
      className={cn("", className)}
    >
      <AccordionItemContext.Provider value={value}>
        {children}
      </AccordionItemContext.Provider>
    </div>
  );
};

const AccordionItemContext = createContext<string | undefined>(undefined);

// AccordionTrigger Component
export const AccordionTrigger: React.FC<AccordionTriggerProps> = ({
  children,
  className,
}) => {
  const context = useContext(AccordionContext);
  const parentValue = useContext(AccordionItemContext);

  if (!context || !parentValue) {
    throw new Error("AccordionTrigger must be used within an AccordionItem");
  }

  const { toggleItem, openItems, type } = context;
  const isOpen =
    type === "single"
      ? openItems === parentValue
      : Array.isArray(openItems) && openItems.includes(parentValue);

  return (
    <button
      onClick={() => toggleItem(parentValue)}
      aria-expanded={isOpen}
      className={cn(
        "w-full cursor-pointer flex items-center justify-between",
        className
      )}
    >
      {children}
      <svg
        width={14}
        height={9}
        viewBox="0 0 14 9"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={cn(
          "transition-all duration-200",
          isOpen ? "rotate-0" : "rotate-180"
        )}
      >
        <path
          d="M1.05824e-07 7.78951L1.25364 9L7.00234 2.60437L12.747 9L14 7.78951L7.00176 6.12113e-07L1.05824e-07 7.78951Z"
          fill="#142C55"
        />
      </svg>
    </button>
  );
};

// AccordionContent Component
export const AccordionContent: React.FC<AccordionContentProps> = ({
  children,
  className,
}) => {
  // const [height, setHeight] = useState(0);

  const context = useContext(AccordionContext);
  const parentValue = useContext(AccordionItemContext);

  if (!context || !parentValue) {
    throw new Error("AccordionContent must be used within an AccordionItem");
  }

  const { openItems, type } = context;
  const isOpen =
    type === "single"
      ? openItems === parentValue
      : Array.isArray(openItems) && openItems.includes(parentValue);

  const contentRef = useRef<HTMLDivElement>(null);

  // useEffect(() => {
  //   if (contentRef.current) {
  //     setHeight(contentRef.current.scrollHeight);
  //   }
  // }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div
      ref={contentRef}
      className={cn("transition-[height] duration-200", className)}
      // style={
      //   {
      //     "--accordion-content-height": `${height}px`,
      //     height: isOpen ? `${height}px` : 0,
      //   } as React.CSSProperties
      // }
      data-state={isOpen ? "open" : "closed"}
    >
      {children}
    </div>
  );
};
