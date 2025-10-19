import { useCopyToClipboard } from "@/hooks/useCopyToClipboard";
import { Button } from "../ui/Button";
import { Modal, ModalContent } from "../ui/modal";
import { cn } from "@/lib/utils";

interface Props {
  isOpen: boolean;
  setIsOpen: (v: boolean) => void;
}

const ShareMaterialModal = ({ isOpen, setIsOpen }: Props) => {
  const [copiedText, copy] = useCopyToClipboard();

  const handleCopy = (text: string) => () => {
    copy(text).catch(() => {
      console.log("Failed to copy");
    });
    copy(text).then((res) => {
      console.log("Copied to clipboard", res);
    });
  };

  return (
    <>
      <Modal open={isOpen} onOpenChange={setIsOpen}>
        <ModalContent className="p-[50px] max-sm:p-[20px] max-sm:w-[335px] max-sm:h-[208px] w-[529px] h-[330px]">
          <div className="flex flex-col">
            <h4 className="font-sora font-medium text-[32px]  max-sm:text-[24px] max-sm:leading-[32px] leading-[48px] tracking-normal text-[#333333] text-center mb-[38px] max-sm:mb-[16px]">
              Share Material
            </h4>
            <div className="flex flex-col gap-[20px] items-center justify-center w-full max-w-[429px] h-[144px] max-sm:w-[295px] max-sm:h-[120px] ">
              <div className="w-full max-sm:h-[50px] h-[62px] p-[21px_16px] bg-[#D9D9D9] text-[#828282] rounded-[10px] font-montserrat font-medium text-[16px] leading-[20px] tracking-normal text-center max-sm:text-[14px] max-sm:leading-[18px] max-sm:p-[16px_12px]">
                https://988.com/asset/39388
              </div>
              <Button
                onClick={handleCopy("https://988.com/asset/39388")}
                className={cn("w-full h-[62px] max-sm:h-[50px] text-[16px]", copiedText && "bg-green-500")}
              >
                {
                  copiedText ? <span className=" ml-2">Copied!</span> : <span className=" ml-2">Copy Link</span>
                }
              </Button>
            </div>
          </div>
        </ModalContent>
      </Modal>
    </>
  );
};

export default ShareMaterialModal;
