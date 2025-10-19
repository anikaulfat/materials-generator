"use client";

import { cn } from "@/lib/utils";
// import { useScopedI18n } from "@/locales/client";
// import MobileDetect from "mobile-detect";
import Link from "next/link";
import ArrowTop from "../ui/icons/arrow-top";
import InstagramIcon from "../ui/icons/instagram-icon";
import FacebookIcon from "../ui/icons/facebook-icon";
import YoutubeIcon from "../ui/icons/youtube-icon";
import TiktokIcon from "../ui/icons/tiktok-icon";
import LogoWhite from "../ui/icons/logo-white";

function Footer({ locale }: { locale: string }) {
  const handleBackTopTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer>
      <div className="bg-mat-gen-primary">
        <div className="max-w-[1280px] mx-auto w-full px-[20px]">
          <div className="md:pt-[120px] md:pb-[80px] pt-[40px] pb-[40px]">
            <div className="flex max-md:flex-col max-md:gap-[49px] items-center justify-between">
              <div className="footer-logo">
                <Link href="/" aria-label="Home">
                  <LogoWhite
                    className="fill-white max-lg:w-[180px] max-md:w-[159px] max-md:h-[45px]"
                    width="209"
                    height="56"
                  />
                </Link>
              </div>
              <div className="footer-action max-md:w-full">
                <div
                  className={cn(
                    "flex max-md:flex-col gap-[17px] items-center md:gap-[40px] lg:gap-[100px] md:py-[12px] lg:py-[11px] lg:px-[32px] md:px-[18px] md:border md:border-white md:rounded-[12px] capitalize",
                    locale === "spa" &&
                      "md:gap-[16px] lg:gap-[50px] xl:gap-[100px] lg:px-[18px] xl:px-[32px] md:px-[16px] md:py-[17px] lg:py-[15px]"
                  )}
                >
                  <button
                    className={cn(
                      "leading-[21px] lg:text-[20px] text-[18px] font-medium text-white font-formaDJRDisplay hover-transition hover:text-[#F3776F] max-md:w-[335px] max-md:border max-md:border-white max-md:h-[56px] max-md:rounded-[12px_12px_12px_0px] capitalize",
                      locale === "spa" &&
                        "xl:text-[20px] lg:text-[18px] md:text-[14px] lg:leading-[21px] md:leading-[17px] md:tracking-[0.7px]"
                    )}
                  >
                    Call 988
                  </button>

                  <button
                    className={cn(
                      "leading-[21px] lg:text-[20px] text-[18px] font-medium text-white font-formaDJRDisplay hover-transition hover:text-[#F3776F] max-md:w-[335px] max-md:border max-md:border-white max-md:h-[56px] max-md:rounded-[12px_12px_12px_0px] capitalize",
                      locale === "spa" &&
                        "xl:text-[20px] lg:text-[18px] md:text-[14px] lg:leading-[21px] md:leading-[17px] md:tracking-[0.7px]"
                    )}
                  >
                    Text 988
                  </button>

                  <Link
                    target="_blank"
                    aria-label="Chat with 988 Lifeline (opens in a new tab)"
                    rel="noopener noreferrer"
                    href={`${locale === "en" ? "https://988lifeline.org/chat" : "https://988lifeline.org/es/chat/"}`}
                    className="inline-flex"
                  >
                    <button
                      className={cn(
                        "leading-[21px] lg:text-[20px] text-[18px] font-medium text-white font-formaDJRDisplay hover-transition hover:text-[#F3776F] max-md:w-[335px] max-md:border max-md:border-white max-md:h-[56px] max-md:rounded-[12px_12px_12px_0px] capitalize",
                        locale === "spa" &&
                          "xl:text-[20px] lg:text-[18px] md:text-[14px] lg:leading-[21px] md:leading-[17px] md:tracking-[0.7px]"
                      )}
                    >
                      Live Chat
                    </button>
                  </Link>
                </div>
              </div>
              <div className="bt-btn max-md:hidden">
                <button
                  onClick={() => handleBackTopTop()}
                  className={cn(
                    "rounded-[12px] inline-flex items-center justify-center gap-[10px] h-[54px] lg:min-w-[206px] min-w-[160px] hover:bg-transparent hover:border-white bg-[#759CD2] border-2 border-[#759CD2] cursor-pointer transition-all duration-300 text-mat-gen-primary hover:text-white group",
                    locale === "spa" && "max-lg:min-w-[140px]"
                  )}
                >
                  <div
                    className={cn(
                      "lg:text-[20px] text-[18px] font-medium leading-[22px]",
                      locale === "spa" && "text-[16px]"
                    )}
                  >
                    Back to top
                  </div>
                  <ArrowTop className="group-hover:fill-white transition-all duration-300 max-lg:w-[15px]" />
                </button>
              </div>
            </div>
            <div className="md:py-[40px] py-[49px]">
              <ul className="flex gap-[26px] items-center justify-center">
                <li>
                  <Link
                    target="_blank"
                    rel="noopener noreferrer"
                    href="https://www.instagram.com/988colorado/"
                    aria-label="Instagram (opens in a new tab)"
                  >
                    <InstagramIcon />
                  </Link>
                </li>
                <li>
                  <Link
                    target="_blank"
                    rel="noopener noreferrer"
                    href="https://www.facebook.com/988colorado"
                    aria-label="Facebook (opens in a new tab)"
                  >
                    <FacebookIcon />
                  </Link>
                </li>
                <li>
                  <Link
                    target="_blank"
                    href="https://www.tiktok.com/@988colorado"
                    aria-label="TikTok (opens in a new tab)"
                    rel="noopener noreferrer"
                  >
                    <TiktokIcon />
                  </Link>
                </li>
                <li>
                  <Link
                    target="_blank"
                    href="https://youtube.com/@988colorado"
                    aria-label="YouTube (opens in a new tab)"
                    rel="noopener noreferrer"
                  >
                    <YoutubeIcon />
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <hr className="h-[2px] bg-white" />
            </div>
            <div className="bt-btn md:hidden flex justify-center mt-[49px]">
              <button
                onClick={() => handleBackTopTop()}
                className="rounded-[12px] inline-flex items-center justify-center gap-[10px] h-[53px] min-w-[206px] hover:bg-transparent hover:border-white bg-[#759CD2] border-2 border-[#759CD2] transition-all duration-300 text-mat-gen-primary hover:text-white group"
              >
                <div className="text-[18px] font-medium leading-[22px]">
                  Back to top
                </div>
                <ArrowTop className="group-hover:fill-white transition-all duration-300" />
              </button>
            </div>
            <div className="md:pt-[40px] pt-[49px]">
              <div className="flex max-md:flex-col max-md:gap-[50px] items-center justify-between">
                <div className="max-md:w-full">
                  <ul className="flex items-center gap-[48px] max-md:justify-between">
                    <li className="font-medium text-white md:text-[20px] md:leading-[100%] hover:text-[#F3776F] capitalize transition-colors duration-200">
                      <Link href="/privacy-policy">Privacy Policy</Link>
                    </li>
                    <li className="font-medium text-white md:text-[20px] md:leading-[100%] hover:text-[#F3776F] transition-colors duration-200">
                      <Link href="https://bha.colorado.gov/accessibility-at-bha">
                        Accessibility
                      </Link>
                    </li>
                  </ul>
                </div>
                <div>
                  <p className="font-medium text-white md:text-[20px] md:leading-[100%]">
                    Copyright © 2024 988 Colorado
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
