import Image from "next/image";
import React from "react";
import { Modal, ModalContent } from "../ui/modal";

interface Props {
  isOpen: boolean;
  setIsOpen: (v: boolean) => void;
  imgUrl: string;
}

const AssetPreviewModal = ({ isOpen, setIsOpen, imgUrl }: Props) => {
  return (
    <Modal open={isOpen} onOpenChange={setIsOpen}>
      <ModalContent className="max-w-[1004px] p-[20px_16px] md:p-[50px]">
        <div className="flex items-center justify-center mb-[24px]">
          <h2 className="font-medium font-forma-dJRDisplay text-[24px] md:text-[32px]  text-text-dark leading-[32px] md:leading-[48px]">
            Asset Preview
          </h2>
        </div>
        <div className="flex flex-col items-center md:flex-row  p-[14px] lg:p-[20px] rounded-[16px] gap-[20px] bg-mat-gen-tertiary-light justify-center">
          <Image
            src={imgUrl}
            alt="Asset Preview"
            width={800}
            height={700}
            className="text-center max-w-[800px] max-h-[700px] "
          />
        </div>
      </ModalContent>
    </Modal>
  );
};

export default AssetPreviewModal;
