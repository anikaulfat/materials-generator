"use client";

// import { useAuthModal } from "@/store/useAuthModal";
import PlayIcon from "../ui/icons/play-icon";

import { Button } from "../ui/Button";
import Link from "next/link";

export default function LandingHero() {
  // const { openModal } = useAuthModal();

  return (
    <section className="bg-[url('/images/get-started-bg.png')] bg-no-repeat bg-cover bg-center bg-mat-gen-primary-dark relative md:pt-[78px] pt-[56px]">
      <div className="absolute inset-0 bg-[#000000] opacity-[0.32] z-0"></div>
      <div className="max-w-[1280px] px-[20px] mx-auto relative z-10">
        <div className="md:pb-[80px] pb-[60px] md:pt-[101px] pt-[60px]">
          <div className="flex items-start md:flex-row flex-col gap-[16px] justify-between">
            <h1 className="md:text-heading-64px text-heading-40px font-forma-dJRDisplay text-white">
              988 Toolkit
            </h1>
            <div className="flex flex-col md:gap-[35px] gap-[24px] max-w-[415px]">
              <p className="font-arial font-normal md:text-[20px] text-[16px] text-white md:leading-[140%]  leading-[20px]">
                Create customized materials for your community! It’s easy.
              </p>
              <Link href={"/get-started"}>
                <Button
                  // onClick={() => openModal("starter")}
                  className="w-max bg-white text-mat-gen-primary"
                >
                  Get Started
                </Button>
              </Link>
            </div>
          </div>

          <div className="relative mt-[40px]">
            <video
              poster="/images/hero-video-poster.png"
              className="md:max-h-[536px] max-md:h-[351px] h-full w-full object-cover rounded-[20px]"
            >
              <source src="/video/hero-video.mp4" type="video/mp4" />
            </video>
            <button
              title="play"
              className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 cursor-pointer"
            >
              <PlayIcon className="max-md:w-[54px] max-md:h-[60px]" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
