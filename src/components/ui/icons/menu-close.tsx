export default function MenuClose(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      width={50}
      height={48}
      viewBox="0 0 50 48"
      fill="none"
      stroke="#142C55"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <rect x="0.5" y="0.5" width={49} height={47} rx="7.5" />
      <path
        d="M32 17L18 31M18 17L32 31"
        // stroke="#142C55"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
