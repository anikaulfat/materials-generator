import { SVGProps } from "react";

export default function Hamburger(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      width="50"
      height="48"
      viewBox="0 0 50 48"
      fill="none"
      stroke="white"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <rect x="0.5" y="0.5" width="49" height="47" rx="7.5" />
      <path
        d="M16 19H34"
        // stroke="white"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M16 24H34"
        // stroke="white"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M16 29H34"
        // stroke="white"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
};
