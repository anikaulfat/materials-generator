"use client";
import Link from "next/link";
import { Button } from "../ui/Button";
import { Modal, ModalContent } from "../ui/modal";

interface Props {
  isOpen: boolean;
  setIsOpen?: (v: boolean) => void;
}

const SaveYourProgressModal = ({ isOpen, setIsOpen }: Props) => {
  return (
    <Modal open={isOpen} onOpenChange={setIsOpen}>

      <ModalContent className="w-[335px] h-[334px]  md:w-[529px] md:h-[456px] px-[20px] py-[32px]  md:p-[50px] flex items-center justify-center">
        <div className="font-sora w-full">
          <div className="flex flex-col items-center bg-[#FFFFFF] rounded-[24px] ">
            <div className="flex flex-col w-[295px] h-[32px] md:w-[429px] md:h-[48px] text-center">
              <h3 className=" text-[24px] md:text-[32px] flex justify-center items-center font-medium text-[#333333] h-[32px] md:h-[48px] tracking-wide">
                Save Your Progress
              </h3>

            </div>
            <div className="pt-[24px] md:pt-[38px]"></div>

            <div className="flex flex-col w-full">


              <div className="flex flex-col gap-[20px] font-medium">
                <Button variant="default" size="default">
                  Sign In
                </Button>
                <Button className="bg-[#F3776F] text-[#142D56] font-medium" variant="default" size="default">
                  Sign Up
                </Button>

              </div>

              <div className="mt-[24px] md:mt-[32px]" />
              <hr className="w-full border-t-[1px] border-[#BFBFBF]" />
              <div className="mt-[24px] md:mt-[32px]" />

              <Link href="/what-next" className="w-full inline-block">
                <Button
                  variant="outline"
                  size="default"
                  className="w-full text-[20px] font-medium"
                >
                  Continue To Download As A Guest
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </ModalContent>
    </Modal>
  );
};

export default SaveYourProgressModal;
