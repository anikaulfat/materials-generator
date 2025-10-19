import { Button } from "../ui/Button";
import { Modal, ModalContent } from "../ui/modal";

interface Props {
  isOpen: boolean;
  setIsOpen: (v: boolean) => void;
}

const LogOutModal = ({ isOpen, setIsOpen }: Props) => {
  return (
    <>
      <Modal open={isOpen} onOpenChange={setIsOpen}>
        <ModalContent className="md:p-[50px] p-[20px] max-w-[529px] w-full">
          <div className="flex flex-col">
            <div className="md:mb-[38px] mb-[16px]">
              <p className="font-forma-dJRDisplay md:text-[32px] text-[24px] md:leading-[48px] leading-[32px] text-text-dark font-medium text-center md:max-w-[280px] max-w-[240px] mx-auto">
                Are You Sure You Want To Sign out?
              </p>
            </div>
            <div className="flex md:flex-row flex-col items-center gap-[16px]">
              <Button className="w-full bg-mat-gen-danger">Sign out</Button>
              <Button variant="outline" className="w-full font-medium">
                No, Stay logged in
              </Button>
            </div>
          </div>
        </ModalContent>
      </Modal>
    </>
  );
};

export default LogOutModal;
