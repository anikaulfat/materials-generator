import Link from "next/link";

// import DownloadIcon from "../icons/download-icon";
// import EditIcon from "../icons/edit-icon";
// import PreviewIcon from "../icons/preview-icon";
import { Button } from "../ui/Button";
import { Modal, ModalContent } from "../ui/modal";
import DownloadIcon from "../ui/icons/download-icon";
import EditIcon from "../ui/icons/edit-icon";
import PreviewIcon from "../ui/icons/preview-icon";
import { AssetItem } from "@/types/asset";
import { downloadImage } from "@/lib/utils";

interface Props {
  isOpen: boolean;
  setIsOpen: (v: boolean) => void;
  setIsPreviewOpen: (v: boolean) => void;
  asset: AssetItem;
}
export const DownloadIsAsModal = ({
  isOpen,
  setIsPreviewOpen,
  setIsOpen,
  asset,
}: Props) => {
  return (
    <>
      <Modal open={isOpen} onOpenChange={setIsOpen}>
        <ModalContent className="h-auto md:p-[50px] p-[40px_20px] max-w-[529px]">
          <div className="flex flex-col justify-center items-center">
            <div className="flex flex-col items-center justify-center gap-[24px] lg:gap-[20px] w-full">
              <Button
                variant="outline"
                onClick={() => {
                  downloadImage(
                    asset.default.audio || asset.default.img,
                    asset.title
                  );
                  setIsOpen(false);
                }}
                className="gap-[10px] bg-mat-gen-primary text-white w-full"
              >
                <DownloadIcon className="stroke-white" />
                Download As Is
              </Button>
              {!asset.static && (
                <Link
                  href={"/editor/" + asset.id}
                  className="inline-block w-full"
                >
                  <Button variant="outline" className="gap-[10px] w-full">
                    <EditIcon />
                    Customize Asset
                  </Button>
                </Link>
              )}
            </div>
            <hr className="md:my-[32px] my-[24px] w-full border-t-[#BFBFBF]" />
            <Button
              onClick={() => {
                setIsOpen(false);
                setIsPreviewOpen(true);
              }}
              variant="outline"
              className="gap-[10px] w-full"
            >
              <PreviewIcon />
              Preview
            </Button>
          </div>
        </ModalContent>
      </Modal>
    </>
  );
};
