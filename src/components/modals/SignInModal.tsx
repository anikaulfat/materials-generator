import { Button } from "../ui/Button";
import EmailIcon from "../ui/icons/email-icon";
import GoogleIcon from "../ui/icons/google-icon";
import { Modal, ModalContent } from "../ui/modal";

interface Props {
  isOpen: boolean;
  setIsOpen: (v: boolean) => void;
}

const SignInModal = ({ isOpen, setIsOpen }: Props) => {
  return (
    <>
      <Modal open={isOpen} onOpenChange={setIsOpen}>
        <ModalContent className="p-[32px_20px] h-[610px] w-[335px] lg:p-[50px] lg:h-[762px] lg:w-[600px] ">
          <div className="flex flex-col  lg:mt-[9px] ">
            <div className=" mb-[] h:[32px] lg:h-[48px]">
              <p className="flex items-center justify-center font-['formaDJRDisplay'] font-[500] text-[24px] lg:text-[32px] leading-[32px] lg:leading-[48px] text-[#333333] ">
                Sign in
              </p>
            </div>
            <form className="flex flex-col gap-[16px] lg:gap-[20px] lg:mb-[16px]">
              <label className="font-['formaDJRDisplay'] font-[500] text-[20px] leading-[24px] text-[#333333] ">
                Email
              </label>
              <input
                type="email"
                name="email"
                placeholder="example@mail.com"
                className="w-[295px] lg:w-[500px] p-[18px_16px] lg:p-[21px_16px] rounded-[12px] h-[50px]  lg:h-[62px] border-[#707070] font-arial border-[1.5px]"
              />
              <label className="font-['formaDJRDisplay'] font-[500] text-[20px] leading-[24px] text-[#333333] ">
                Password
              </label>
              <input
                type="password"
                name="password"
                placeholder="Enter Password"
                className=" w-[295px] lg:w-[500px] p-[18px_16px] lg:p-[21px_16px] rounded-[12px] h-[50px] lg:h-[62px] border-[#707070] font-arial border-[1.5px]"
              />
              <p className="text-right font-['formaDJRDisplay'] font-[500] text-[16px] lg:text-[20px] leading-[24px] text-mat-gen-tertiary mt-[]">
                Forgot Password?
              </p>
            </form>
            <div className="flex flex-col items-center justify-center mt-[16px]">
              <button className="w-[295px] lg:w-[500px] flex items-center justify-center h-[50px] lg:h-[62px] px-[28px] py-[26px] bg-mat-gen-primary text-[#FFFFFF] rounded-[12px] font-['formaDJRDisplay'] font-[500] text-[20px] leading-[24px] ">
                <div className="flex items-center justify-center">Sign in</div>
              </button>
            </div>
            <hr className="my-[20px] lg:my-[24px] w-[295px] lg:w-[500px] bg-[#E0E0E0] border-[1px] border-[#BFBFBF]"/>
            <div className="mb-[20px] lg:mb-[24px] h-[24px] lg:h-[32px]">
              <p className="flex items-center justify-center font-['formaDJRDisplay'] font-[500] text-[20px] lg:text-[24px] leading-[24px] lg:leading-[32px] text-[#333333] ">
                Don’t Have An Account?
              </p>
            </div>
            <div className="flex flex-col items-center justify-center gap-[16px]">
              <Button
                variant="outline"
                className="w-[295px]  lg:w-[500px] flex items-center justify-center h-[50px]  lg:h-[62px] px-[28px] py-[26px] bg-white text-mat-gen-primary rounded-[12px] font-['formaDJRDisplay'] font-[500] text-[20px] leading-[24px] gap-[10px]">
                <GoogleIcon /> Continue With Google
              </Button>
              <Button
                variant="outline"
                className="w-[295px] lg:w-[500px] flex items-center justify-center h-[50px] lg:h-[62px] px-[28px] py-[26px] bg-white text-mat-gen-primary rounded-[12px] font-['formaDJRDisplay'] font-[500] text-[20px] leading-[24px] gap-[10px]">
                <EmailIcon /> Sign Up With Email
              </Button>
            </div>
          </div>
        </ModalContent>
      </Modal>
    </>
  );
};

export default SignInModal;
