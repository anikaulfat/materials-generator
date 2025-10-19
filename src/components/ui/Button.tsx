import { cn } from "@/lib/utils";
import { cva } from "class-variance-authority";
import React from "react";

//define button style
const buttonVariants = cva(
  "inline-flex items-center justify-center rounded-[12px] transition cursor-pointer focus-visible:outline-none disabled:opacity-50 disabled:pointer-events-none transition-all duration-300",
  {
    variants: {
      variant: {
        default:
          "bg-mat-gen-primary font-forma-dJRDisplay text-white text-[20px] font-medium leading-[24px]",
        outline:
          "border border-mat-gen-primary-dark font-forma-dJRDisplay text-mat-gen-primary-dark text-[20px] leading-[24px]",
        link: "font-forma-dJRDisplay font-medium text-white leading-[24px] text-[20px]",
      },
      size: {
        default: "md:h-[62px] h-[50px] md:p-[16px_28px] p-[12px_28px]",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
);

//making button props
export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "default" | "outline" | "link";  
  size?: "default";
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ children, variant, size, className, ...props }, ref) => {
    return (
      <button
        ref={ref}
        {...props}
        className={cn(buttonVariants({ variant, size }), className)}
      >
        {children}
      </button>
    );
  }
);

Button.displayName = "Button";

export { Button, buttonVariants };
