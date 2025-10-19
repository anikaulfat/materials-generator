import { Button } from "../ui/Button";
import { Modal, ModalContent } from "../ui/modal";

interface Props {
  isOpen: boolean
  setIsOpen: (v: boolean) => void
  onDelete?: () => void
}

const DeleteMaterial = ({ isOpen, setIsOpen, onDelete }: Props) => {
  return (
    <>
      <Modal open={isOpen} onOpenChange={setIsOpen}>
        <ModalContent className="md:p-[50px] p-[20px] max-w-[529px] ">
          <div className="flex flex-col">
            <div className="flex items-center flex-col gap-[16px]">
              <p className="font-forma-dJRDisplay md:text-[32px] text-[24px] md:leading-[48px] leading-[32px] text-text-dark text-center font-medium">
                Are You Sure You want To Delete This Material?
              </p>
            </div>
            <div className="md:flex-row flex-col flex items-center gap-[16px] md:mt-[38px] mt-[16px]">
              <Button className=" w-full bg-mat-gen-danger mf " onClick={onDelete}>Yes, delete</Button>
              <Button
                className=" w-full "
                onClick={() => setIsOpen(false)}
                variant="outline"
              >
                No, keep
              </Button>
            </div>
          </div>
        </ModalContent>
      </Modal>
    </>
  );
};

export default DeleteMaterial;
