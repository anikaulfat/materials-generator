import React from "react";

export default function CircleCrossIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      width="32"
      height="32"
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <path
        d="M15.041 16L11 11.959L11.9589 11L16 15.0411L20.041 11L21 11.959L16.9589 16L21 20.0411L20.041 21L16 16.959L11.9589 21L11 20.0411L15.041 16Z"
        fill="#142D56"
      />
      <path
        d="M29.3334 16C29.3334 8.63616 23.3638 2.66663 16.0001 2.66663C8.63628 2.66663 2.66675 8.63616 2.66675 16C2.66675 23.3637 8.63628 29.3333 16.0001 29.3333C23.3638 29.3333 29.3334 23.3637 29.3334 16Z"
        stroke="#142D56"
        strokeWidth="1.5"
      />
    </svg>
  );
}
