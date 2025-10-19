"use client";

import AssetPreviewModal from "@/components/modals/AssetPreviewModal";
import SelectFileTypeModal from "@/components/modals/SelectFileTypeModal";
import { Button } from "@/components/ui/Button";
import AddPlusIcon from "@/components/ui/icons/add-plus-icon";
import DownloadIcon from "@/components/ui/icons/download-icon";
import EditPenIcon from "@/components/ui/icons/edit-pen-icon";
import PdfInstruction from "@/components/ui/icons/pdf-instruction";
import PreviewIcon from "@/components/ui/icons/preview-icon";
import { assetsData } from "@/data";

import { useEffect, useState } from "react";

type Props = {
  onEdit?: () => void;
  onCreate?: () => void;
  imgUrl?: string;
  handleDownload?: (t: string) => void;
};

export default function WhatNext({
  onEdit,
  onCreate,
  imgUrl,
  handleDownload,
}: Props) {
  const [isOpenModal, setIsOpenModal] = useState(false);

  const [isOpenPreviewModal, setIsOpenPreviewModal] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <section>
      <div className="p-[100px_0] px-[20px] max-w-[548px] w-full mx-auto">
        <div className="flex flex-col items-center">
          <h1 className="font-forma-dJRDisplay text-text-dark font-bold md:text-[48px] md:leading-[72px] text-[24px] leading-[32px] text-center">
            Choose What to do Next
          </h1>
          <p className="md:mt-[12px] mt-[10px] text-text-light font-arial text-[16px] md:text-[20px] font-normal md:leading-[140%] leading-[20px] text-center">
            What language(s) would you like your materials to be in?
          </p>

          <div className="mt-[32px] w-full">
            <Button
              onClick={() => setIsOpenModal(true)}
              className="gap-[10px] md:mb-0 mb-[16px] p-[24px_32px] w-full md:max-w-[508px] min-w-335px]"
            >
              <DownloadIcon className="stroke-white" />
              Download Material
            </Button>
          </div>

          <div className="md:mt-[32px] flex flex-col md:gap-[32px] gap-[16px] w-full">
            <div className="flex flex-col md:flex-row justify-center md:gap-[20px] gap-[16px]">
              <Button
                variant="outline"
                className="gap-[10px] p-[16px_32px] font-medium"
              >
                <PdfInstruction />
                Download Instructions
              </Button>
              <Button
                onClick={onEdit}
                variant="outline"
                className="gap-[10px] p-[24px_32px] font-medium"
              >
                <EditPenIcon />
                Edit Material
              </Button>
            </div>
            <div className="flex flex-col md:flex-row justify-center md:gap-[20px] gap-[16px]">
              <Button
                onClick={() => setIsOpenPreviewModal(true)}
                variant="outline"
                className="gap-[10px] p-[24px_32px] font-medium"
              >
                <PreviewIcon />
                Preview
              </Button>
              <Button
                onClick={onCreate}
                variant="outline"
                className="gap-[10px] p-[24px_32px] font-medium"
              >
                <AddPlusIcon />
                Create New
              </Button>
            </div>
          </div>
        </div>
      </div>
      <AssetPreviewModal
        isOpen={isOpenPreviewModal}
        setIsOpen={setIsOpenPreviewModal}
        imgUrl={imgUrl || assetsData[0].default.img}
      />
      <SelectFileTypeModal
        isOpen={isOpenModal}
        setIsOpen={setIsOpenModal}
        onDownload={handleDownload}
      />
    </section>
  );
}
