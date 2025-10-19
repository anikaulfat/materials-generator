import Link from "next/link";
import { Button } from "../ui/Button";
import { useAuthModal } from "@/store/useAuthModal";

const GetStartedModalContent = () => {
  const { closeModal } = useAuthModal();
  // const { openModal, closeModal } = useAuthModal();

  return (
    <>
      <div className="flex flex-col items-center justify-center">
        <div className="md:mb-[38px] mb-[24px]">
          <h5 className="font-medium md:text-[32px] text-[24px] md:leading-[48px] leading-[32px] text-text-dark text-center font-forma-dJRDisplay">
            Have An Account?
          </h5>
        </div>
        {/* <div className="flex flex-col items-center justify-center md:gap-[20px] gap-[16px] w-full">
          <Button className="w-full"
          // onClick={() => openModal("login")}
          >
            Sign In
          </Button>
          <Button
            className="w-full bg-[#F3776F] text-mat-gen-primary"
          // onClick={() => openModal("signup")}
          >
            Sign Up
          </Button>
        </div>
        <hr className="md:my-[32px] my-[24px] w-full border-t-[#E0E0E0]" /> */}
        <Link
          onClick={() => closeModal()}
          href="/get-started"
          className="inline-block w-full"
        >
          <Button variant="outline" className="w-full text-mat-gen-primary">
            Continue As A Guest
          </Button>
        </Link>
      </div>
    </>
  );
};

export default GetStartedModalContent;
