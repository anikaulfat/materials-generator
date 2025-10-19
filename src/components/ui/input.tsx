import { cn } from "@/lib/utils";
import React from "react";

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  className?: string;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
}

const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ placeholder, className, type, onChange, ...props }, ref) => {
    return (
      <input
        type={type}
        className={cn(
          "font-arial border-[1.5px] border-[#707070] text-[#333333] text-[16px] leading-[20px] md:h-[62px] h-[50px] w-full md:p-[20px_16px] p-[14px_16px] rounded-[12px] placeholder:text-[#9AA5B5] focus:outline-none",
          className
        )}
        ref={ref}
        placeholder={placeholder}
        onChange={onChange}
        {...props}
      />
    );
  }
);

Input.displayName = "Input";

export default Input;
