"use client";

import { cn } from "@/lib/utils";
import React, { useEffect, useRef, useState } from "react";
import ArrowDownIcon from "./icons/arrow-down-icon";

export type SelectValueType = { value: string; label: string } | null;

type SelectProps = {
  children: React.ReactNode;
  defaultValue?: SelectValueType;
  className?: string;
  onValueChange?: (value: SelectValueType) => void;
};

type SelectTriggerProps = {
  children: React.ReactNode;
  className?: string;
};

type SelectValueProps = {
  placeholder?: string;
  className?: string;
};

type SelectContentProps = {
  children: React.ReactNode;
  className?: string;
};

type SelectItemProps = {
  value: string;
  children: React.ReactNode;
  className?: string;
};

const SelectContext = React.createContext<{
  isOpen: boolean;
  selectedValue: SelectValueType;
  setIsOpen: (open: boolean) => void;
  onSelect: (value: SelectValueType) => void;
} | null>(null);

const useSelectContext = () => {
  const context = React.useContext(SelectContext);
  if (!context)
    throw new Error("Select components must be used within <Select>");
  return context;
};

const Select = ({
  children,
  defaultValue,
  onValueChange,
  className,
}: SelectProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const [selectedValue, setSelectedValue] = useState<SelectValueType | null>(
    defaultValue ?? null
  );

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const handleSelect = (value: SelectValueType) => {
    setSelectedValue(value);
    setIsOpen(false);
    if (onValueChange) onValueChange(value);
  };

  return (
    <div ref={containerRef} className={cn("relative inline-block", className)}>
      <SelectContext.Provider
        value={{
          isOpen,
          selectedValue,
          setIsOpen,
          onSelect: handleSelect,
        }}
      >
        {children}
      </SelectContext.Provider>
    </div>
  );
};

const SelectTrigger = ({ children, className }: SelectTriggerProps) => {
  const { setIsOpen, isOpen } = useSelectContext();
  return (
    <button
      className={cn(
        "w-full h-full flex items-center justify-between px-4 py-[12px] focus:outline-none gap-[6px] border border-border-mat-gen-primary rounded-[12px] cursor-pointer",
        className
      )}
      onClick={() => setIsOpen(!isOpen)}
    >
      {children}
      <ArrowDownIcon
        className={cn(
          "transition-all duration-300 stroke-[#142C55]",
          isOpen && "rotate-180"
        )}
      />
    </button>
  );
};

const SelectValue = ({ placeholder, className }: SelectValueProps) => {
  const { selectedValue } = useSelectContext();

  return (
    <span
      className={cn(
        "font-forma-dJRDisplay text-[20px] font-medium leading-[24px] text-text-dark",
        className
      )}
    >
      {selectedValue?.label || placeholder}
    </span>
  );
};

const SelectContent = ({ children, className }: SelectContentProps) => {
  const { isOpen } = useSelectContext();
  if (!isOpen) return null;

  return (
    <div
      className={cn(
        "absolute w-full left-0 z-50 mt-1 bg-white rounded-[8px] overflow-hidden shadow-[0px_1px_2px_0px_#3A3A443D]",
        className
      )}
    >
      <div className="p-[16px] flex flex-col gap-[10px]">{children}</div>
    </div>
  );
};

const SelectItem = ({ value, children, className }: SelectItemProps) => {
  const { onSelect, selectedValue } = useSelectContext();

  if (selectedValue?.value === value) return null;

  return (
    <div
      onClick={() => onSelect({ value, label: String(children) })}
      className={cn(
        "cursor-pointer border border-[#E0E0E0] rounded-[12px] text-mat-gen-primary text-[20px] leading-[24px] font-medium p-[16px_28px]",
        // selectedValue?.value === value && "bg-[#685E5E]",
        className
      )}
    >
      {children}
    </div>
  );
};

export { Select, SelectContent, SelectItem, SelectTrigger, SelectValue };
