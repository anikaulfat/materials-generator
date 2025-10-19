"use client";

import * as React from "react";

import { cn } from "@/lib/utils";

export type LabelProps = React.LabelHTMLAttributes<HTMLLabelElement>;

function Label({ className, ...props }: LabelProps) {
  return (
    <label
      data-slot="label"
      className={cn(
        "flex items-center gap-2 text-[20px] leading-[24px] text-text-dark font-medium font-forma-dJRDisplay select-none group-data-[disabled=true]:pointer-events-none",
        className
      )}
      {...props}
    />
  );
}

export { Label };
