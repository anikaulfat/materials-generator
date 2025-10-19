"use client";

import { cn } from "@/lib/utils";

import { useState } from "react";
// import DownloadIcon from "../icons/download-icon";
import { Button } from "../ui/Button";
import { Modal, ModalContent } from "../ui/modal";

interface Props {
  isOpen: boolean;
  setIsOpen: (v: boolean) => void;
  onDownload?: (t: string) => void;
}

const fileTypes = [
  {
    label: "JPEG",
    value: "jpeg",
  },
  {
    label: "PNG",
    value: "png",
  },
  {
    label: "PDF",
    value: "pdf",
  },
];

const SelectFileTypeModal = ({ isOpen, setIsOpen, onDownload }: Props) => {
  const [selectedFileType, setSelectedFileType] = useState("jpeg");

  return (
    <>
      <Modal open={isOpen} onOpenChange={setIsOpen}>
        <ModalContent className="md:p-[50px] p-[32px_20px]">
          <div className="flex flex-col">
            <div className="flex flex-col gap-[16px] md:mb-[38px] mb-[24px]">
              <h5 className="font-forma-dJRDisplay font-medium md:text-[32px] text-[24px] md:leading-[48px] leading-[32px] text-text-dark text-center">
                Select A File Type
              </h5>
            </div>
            <div className="flex flex-col gap-[16px]">
              {fileTypes.map((file) => (
                <Button
                  onClick={() => setSelectedFileType(file.value)}
                  variant="outline"
                  key={file.value}
                  className={cn(
                    "font-medium",
                    selectedFileType === file.value &&
                      "bg-mat-gen-primary-hover text-white"
                  )}
                >
                  {file.label}
                </Button>
              ))}
            </div>
            <hr className="my-[32px] w-full border-t-[#E0E0E0]" />

            <Button
              onClick={() => {
                onDownload?.(selectedFileType);
                setIsOpen(false);
              }}
              className="gap-[10px] w-full"
            >
              {/* <DownloadIcon className="stroke-white" />  */}
              Download
            </Button>
          </div>
        </ModalContent>
      </Modal>
    </>
  );
};

export default SelectFileTypeModal;
