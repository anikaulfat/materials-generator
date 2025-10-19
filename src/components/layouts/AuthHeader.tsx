"use client";

import Link from "next/link";
import { useState } from "react";

// import { Button } from "../ui/Button";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";

// import { useAuthModal } from "@/store/useAuthModal";

export default function LandingHeader() {
  const [isLoggedIn] = useState(false);
  // const { openModal } = useAuthModal();

  const pathname = usePathname();
  const isHome = pathname === "/";

  return (
    <header
      className={cn(
        "",
        isHome
          ? "bg-[#00000029] absolute top-0 left-0 right-0 z-[99]"
          : "bg-white"
      )}
    >
      <div className="md:p-[14px_20px] p-[10px_20px] max-w-[1280px] mx-auto">
        <div className="flex items-center justify-between">
          <Link
            href="/"
            className={cn(
              "inline-block w-max font-forma-dJRDisplay md:font-bold font-medium md:text-[24px] text-[20px] m:leading-[32px] leading-[24px]",
              isHome ? "text-white" : "text-mat-gen-primary"
            )}
          >
            988 Tool Kit
          </Link>
          {isLoggedIn ? (
            <div className="w-[59px] h-[59px] rounded-full bg-[#D9D9D9] flex items-center justify-center">
              <svg
                width="24"
                height="25"
                viewBox="0 0 24 25"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M7.5 9.5C8.32843 9.5 9 8.82843 9 8C9 7.17157 8.32843 6.5 7.5 6.5C6.67157 6.5 6 7.17157 6 8C6 8.82843 6.67157 9.5 7.5 9.5Z"
                  stroke="#A7A7A7"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M2.5 12.5C2.5 8.02166 2.5 5.78249 3.89124 4.39124C5.28249 3 7.52166 3 12 3C16.4783 3 18.7175 3 20.1088 4.39124C21.5 5.78249 21.5 8.02166 21.5 12.5C21.5 16.9783 21.5 19.2175 20.1088 20.6088C18.7175 22 16.4783 22 12 22C7.52166 22 5.28249 22 3.89124 20.6088C2.5 19.2175 2.5 16.9783 2.5 12.5Z"
                  stroke="#A7A7A7"
                  strokeWidth="2"
                />
                <path
                  d="M5 21.4999C9.37246 16.2749 14.2741 9.38401 21.4975 14.0424"
                  stroke="#A7A7A7"
                  strokeWidth="2"
                />
              </svg>
            </div>
          ) : (
            <div className="flex items-center gap-[16px]">
              {/* <Button
                variant="link"
                // onClick={() => openModal("login")}
                className={cn(
                  "md:h-max h-max max-md:text-[14px] max-md:leading-[24px] md:py-0 py-0",
                  isHome ? "" : "text-mat-gen-primary"
                )}
              >
                Sign In
              </Button>
              <Button
                variant="outline"
                // onClick={() => openModal("signup")}
                className={cn(
                  "md:h-[50px] h-[36px] md:w-[120px] max-md:text-[14px] max-md:leading-[24px] w-[85px] md:p-[10px] p-2 font-medium",
                  isHome ? "border-white text-white" : ""
                )}
              >
                Sign Up
              </Button> */}
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
