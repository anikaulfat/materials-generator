import React from "react";

export default function DashboardStaticIcon(
  props: React.SVGProps<SVGSVGElement>
) {
  return (
    <svg
      width="24"
      height="24"
      viewBox="0 0 25 24"
      fill="none"
      stroke="#142D56"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <path d="M7.5 17V13" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M12.5 17V7" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M17.5 17V11" strokeWidth="1.5" strokeLinecap="round" />
      <path
        d="M3 12C3 7.52166 3 5.28249 4.39124 3.89124C5.78249 2.5 8.02166 2.5 12.5 2.5C16.9783 2.5 19.2175 2.5 20.6088 3.89124C22 5.28249 22 7.52166 22 12C22 16.4783 22 18.7175 20.6088 20.1088C19.2175 21.5 16.9783 21.5 12.5 21.5C8.02166 21.5 5.78249 21.5 4.39124 20.1088C3 18.7175 3 16.4783 3 12Z"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
    </svg>
  );
}
