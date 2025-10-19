import React from 'react'

export default function AddPlusIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      width="25"
      height="24"
      viewBox="0 0 25 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <path
        d="M11.9444 12.5556V17H13.0556V12.5556H17.5V11.4444H13.0556V7H11.9444V11.4444H7.5V12.5556H11.9444Z"
        fill="#142D56"
      />
      <path
        d="M22.5 12C22.5 6.47715 18.0228 2 12.5 2C6.97715 2 2.5 6.47715 2.5 12C2.5 17.5228 6.97715 22 12.5 22C18.0228 22 22.5 17.5228 22.5 12Z"
        stroke="#142D56"
        strokeWidth="1.5"
      />
    </svg>
  );
}
