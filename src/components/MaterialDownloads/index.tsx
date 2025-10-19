"use client";
import { useRouter } from "next/navigation";
import { Button } from "../ui/Button";
import ArrowDownIcon from "../ui/icons/arrow-down-icon";
import DownloadIcon from "../ui/icons/download-icon";
import SearchIcon from "../ui/icons/search-icon";
import SelectFileTypeModal from "../modals/SelectFileTypeModal";
import { useState } from "react";

type Props = {
  onDownload?: (t: string) => void;
};

export default function MaterialDownloads({ onDownload }: Props) {
  const navigate = useRouter();
  const [isOpenModal, setIsOpenModal] = useState(false);
  return (
    <section className="py-[40px] md:py-[60px] lg:py-[100px]">
      <div className="max-w-[1440px] mx-auto flex justify-center px-[20px]">
        <div className="flex flex-col items-center">
          <div className="flex flex-col gap-[10px] md:gap-[12px]">
            <h1 className="font-forma-dJRDisplay text-text-dark font-bold text-[24px] md:text-[48px] leading-[32px] md:leading-[72px] text-center">
              Material Successfully downloaded!
            </h1>
            <p className="font-arial leading-[20px] md:leading-[140%] text-[16px] md:text-[20px] text-center text-[#666666]">
              What language(s) would you like your materials to be in?
            </p>
          </div>

          <div className="mt-[32px] w-full">
            <div className="flex md:flex-row md:gap-[20px] gap-[16px] flex-col  justify-center text-text-dark w-full">
              <Button
                onClick={() => navigate.push("/")}
                variant="outline"
                className="gap-[10px] font-medium md:px-[25px]"
              >
                <ArrowDownIcon className="rotate-90" />
                Back To home
              </Button>

              <Button
                onClick={() => setIsOpenModal(true)}
                variant="outline"
                className="gap-[10px] font-medium"
              >
                <DownloadIcon />
                Download again
              </Button>
              <Button
                onClick={() => navigate.push("/assets")}
                variant="outline"
                className="gap-[10px] font-medium"
              >
                <SearchIcon />
                See More Assets
              </Button>
            </div>
          </div>
        </div>
      </div>
      <SelectFileTypeModal
        isOpen={isOpenModal}
        setIsOpen={setIsOpenModal}
        onDownload={onDownload}
      />
    </section>
  );
}
