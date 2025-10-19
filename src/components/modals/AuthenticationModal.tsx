import React from "react";
import { Modal, ModalContent } from "../ui/modal";
import LoginModalContent from "./LoginModalContent";
import CreateAccountModalContent from "./CreateAccountModalContent";
import GetStartedModalContent from "./GetStartedModalContent";
import ForgetPasswordModalContent from "./ForgetPasswordModalContent";

type Props = {
  type: string | null;
  isOpen: boolean;
  onOpenChange: React.Dispatch<React.SetStateAction<boolean>>;
};

function AuthenticationModal({ isOpen, onOpenChange, type }: Props) {
  return (
    <Modal open={isOpen} onOpenChange={onOpenChange}>
      <ModalContent className="md:p-[50px] p-[32px_20px]">
        <RenderContent type={type} />
      </ModalContent>
    </Modal>
  );
}

const RenderContent = ({ type }: { type: string | null }) => {
  switch (type) {
    case "login":
      return <LoginModalContent />;
    case "signup":
      return <CreateAccountModalContent />;
    case "starter":
      return <GetStartedModalContent />;
    case "forgot":
      return <ForgetPasswordModalContent />;
    default:
      return null;
  }
};

export default AuthenticationModal;
