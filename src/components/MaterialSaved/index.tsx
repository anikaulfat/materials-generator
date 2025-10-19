"use client";

import { useState } from "react";
import SelectFileTypeModal from "../modals/SelectFileTypeModal";
import { Button } from "../ui/Button";
import AddPlusIcon from "../ui/icons/add-plus-icon";
import DashboardStaticIcon from "../ui/icons/dashboard-static-icon";
import DownloadIcon from "../ui/icons/download-icon";
import PdfInstruction from "../ui/icons/pdf-instruction";
import Pencil from "../ui/icons/pencil";
import PreviewIcon from "../ui/icons/preview-icon";

export default function MaterialSaved() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <section className="py-[40px] md:py-[60px] lg:py-[100px]">
      <div className="max-w-[1440px] mx-auto flex justify-center px-[20px]">
        <div className="flex flex-col items-center">
          <div className="flex flex-col gap-[10px] md:gap-[12px]">
            <h1 className="font-forma-dJRDisplay text-text-dark font-bold text-[24px] md:text-[48px] leading-[32px] md:leading-[72px] text-center">
              Material Saved!
            </h1>
            <p className="font-arial leading-[20px] md:leading-[140%] text-[16px] md:text-[20px] text-center text-[#666666]">
              What language(s) would you like your materials to be in?
            </p>
          </div>

          <div className="md:mt-[32px] mt-[24px] max-w-[767px] mx-auto w-full">
            <div className="flex md:flex-row md:gap-[20px] gap-[16px] flex-col  justify-center flex-wrap w-full">
              <Button
                variant="outline"
                onClick={() => setIsModalOpen(true)}
                className="gap-[10px] font-medium md:px-[25px]"
              >
                <DownloadIcon />
                Download Materials
              </Button>
              <Button
                variant="outline"
                className="gap-[10px] font-medium md:px-[25px]"
              >
                <PdfInstruction />
                Download Instructions
              </Button>
              <Button
                variant="outline"
                className="gap-[10px] font-medium md:px-[25px]"
              >
                <Pencil />
                Edit Material
              </Button>

              <Button
                variant="outline"
                className="gap-[10px] font-medium md:px-[25px]"
              >
                <PreviewIcon />
                Preview
              </Button>
              <Button
                variant="outline"
                className="gap-[10px] font-medium md:px-[25px]"
              >
                <DashboardStaticIcon />
                View Dashboard
              </Button>
              <Button
                variant="outline"
                className="gap-[10px] font-medium md:px-[25px]"
              >
                <AddPlusIcon />
                Create New
              </Button>
            </div>
          </div>
        </div>
      </div>
      <SelectFileTypeModal isOpen={isModalOpen} setIsOpen={setIsModalOpen} />
    </section>
  );
}
