"use client";

import { cn } from "@/lib/utils";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Button } from "../ui/Button";
import PlusIcon from "../ui/icons/plus-icon";

interface DashboardHeaderProps {
  children: React.ReactNode;
}

export default function DashboardHeader({ children }: DashboardHeaderProps) {
  const pathname = usePathname();

  const navigationItems = [
    {
      label: "My Materials",
      href: "/dashboard",
    },
    {
      label: "Download History",
      href: "/dashboard/download-history",
    },
    {
      label: "Settings",
      href: "/dashboard/settings",
    },
  ];

  return (
    <div className="max-w-[1280px] mx-auto w-full px-[20px]">
      <div className="flex flex-col md:flex-row justify-between items-center md:pt-[60px] pt-[40px] pb-[32px] w-full">
        <div className="bg-white w-full md:max-w-[439px] md:h-[54px] h-[50px] p-[8px] border border-[#E0E0E0] rounded-[12px]">
          {/* Navigation */}
          <nav className="flex items-center h-full w-full">
            <ul className="flex flex-row justify-between h-full w-full">
              {navigationItems.map((item) => (
                <li className="" key={item.label}>
                  <Link
                    href={item.href}
                    className={cn(
                      "bg-mat-gen-primary rounded-[10px] md:p-[6px_16px] p-[4px_14px] inline-flex",
                      pathname !== item.href && "bg-transparent"
                    )}
                  >
                    <span
                      className={cn(
                        "text-[#333333] font-forma-dJRDisplay text-[14px] md:text-[20px] font-medium leading-[24px]",
                        pathname === item.href && "text-white"
                      )}
                    >
                      {item.label}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="hidden md:block">
          <Button className="w-full md:h-[54px] gap-[10px]">
            <PlusIcon className="w-[24px] h-[24px]" />
            Start New Material
          </Button>
        </div>
      </div>
      {children}
    </div>
  );
}
