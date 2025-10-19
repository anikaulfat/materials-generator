"use client";

import { useState } from "react";
import LogOutModal from "../modals/LogOutModal";
import { Button } from "../ui/Button";
import Input from "../ui/input";
import PreviewIcon from "../ui/icons/preview-icon";
import { Label } from "../ui/label";
import { cn } from "@/lib/utils";

const Setting = () => {
  const [changeEmail, setChangeEmail] = useState(false);
  const [changePassword, setChangePassword] = useState(false);
  const [isLogoutOpen, setIsLogoutOpen] = useState(false);

  return (
    <div className="w-full mb-[40px]">
      <div className="mb-[20px]">
        <h1 className="font-forma-dJRDisplay font-medium text-[32px] leading-[48px] text-text-dark">
          Settings
        </h1>
      </div>
      <div className="flex flex-col gap-[16px]">
        <div className="bg-white rounded-[14px]">
          <div className="p-[14px]">
            <p className="font-forma-dJRDisplay font-medium text-[20px] leading-[24px] text-text-light">
              Name
            </p>
          </div>
          <hr className="border-t-[#E0E0E0]" />
          <div className="flex md:flex-row flex-col gap-[16px] md:items-center md:justify-between pt-[10px] px-[16px] pb-[16px]">
            <p className="font-forma-dJRDisplay md:font-bold font-medium md:text-[24px] text-[20px] text-text-dark md:leading-[32px] leading-[24px]">
              Gregg Name
            </p>
            <Button
              variant="outline"
              onClick={() => setIsLogoutOpen(true)}
              className="md:w-[114px] font-medium text-mat-gen-danger border-mat-gen-danger"
            >
              Logout
            </Button>
          </div>
        </div>

        <div className="bg-white rounded-[14px]">
          <div className="p-[14px]">
            <p className="font-forma-dJRDisplay font-medium text-[20px] leading-[24px] text-text-light">
              Email
            </p>
          </div>
          <hr className="border-t-[#E0E0E0]" />
          <div className="flex md:flex-row flex-col md:items-center md:justify-between pt-[10px] px-[16px] pb-[16px] gap-[16px]">
            <div>
              <p className="font-forma-dJRDisplay md:font-bold font-medium md:text-[24px] text-[20px] text-text-dark md:leading-[32px] leading-[24px]">
                Gregg@ameliecompany.com
              </p>
            </div>

            {changeEmail ? (
              <Button
                onClick={() => setChangeEmail(false)}
                className="font-medium border-mat-gen-danger text-mat-gen-danger max-md:hidden"
                variant="outline"
              >
                Cancel
              </Button>
            ) : (
              <Button
                variant="outline"
                onClick={() => setChangeEmail(true)}
                className="font-medium"
              >
                Change Email
              </Button>
            )}
          </div>

          <div className={cn("px-[16px] w-full", changeEmail && "pb-[16px]")}>
            {changeEmail ? (
              <div className="grid md:grid-cols-2 items-center md:gap-[20px] gap-[16px] w-full">
                <div className="flex flex-col gap-[10px]">
                  <Label>New Email</Label>
                  <Input
                    placeholder="example@mail.com"
                    className="font-normal"
                  />
                </div>
                <div className="flex flex-col gap-[10px]">
                  <Label>Confirm Email</Label>
                  <Input
                    placeholder="example@mail.com"
                    className="font-normal"
                  />
                </div>
              </div>
            ) : null}

            {changeEmail && (
              <div className="mt-[24px] w-full">
                <Button
                  onClick={() => setChangeEmail(false)}
                  className="font-medium border-mat-gen-danger text-mat-gen-danger md:hidden max-md:w-full"
                  variant="outline"
                >
                  Cancel
                </Button>
              </div>
            )}
          </div>
        </div>

        <div className="bg-white rounded-[14px]">
          <div className="p-[14px]">
            <p className="font-forma-dJRDisplay font-medium text-[20px] leading-[24px] text-text-light">
              Password
            </p>
          </div>
          <hr className="border-t-[#E0E0E0]" />
          {changePassword ? (
            <div className="p-[16px] grid md:grid-cols-2 md:gap-[16px_20px] gap-[16px]">
              <div className="flex flex-col gap-[10px]">
                <Label>Old Password</Label>
                <div className="relative flex items-center justify-end">
                  <Input
                    placeholder="***************************"
                    className="font-normal"
                  />
                  <PreviewIcon className="stroke-mat-gen-primary absolute right-[16px] cursor-pointer" />
                </div>
              </div>

              <div className="flex justify-end max-md:hidden">
                <Button
                  variant="outline"
                  onClick={() => setChangePassword(false)}
                  className="font-medium text-mat-gen-danger border-mat-gen-danger"
                >
                  Cancel
                </Button>
              </div>
              <div className="flex flex-col gap-[10px]">
                <Label>New Password</Label>
                <div className="relative flex items-center justify-end">
                  <Input
                    placeholder="Enter New Password"
                    className="font-normal"
                  />
                  <PreviewIcon className="stroke-mat-gen-primary absolute right-[16px] cursor-pointer" />
                </div>
              </div>
              <div className="flex flex-col gap-[10px]">
                <Label>Confirm Password</Label>
                <div className="relative flex items-center justify-end">
                  <Input
                    placeholder="Confirm New Password"
                    className="font-normal"
                  />
                  <PreviewIcon className="stroke-mat-gen-primary absolute right-[16px] cursor-pointer" />
                </div>
              </div>
              <Button
                variant="outline"
                onClick={() => setChangePassword(false)}
                className="font-medium text-mat-gen-danger border-mat-gen-danger md:hidden mt-[8px]"
              >
                Cancel
              </Button>
            </div>
          ) : (
            <div className="flex md:flex-row flex-col gap-[16px] md:items-center md:justify-between pt-[10px] px-[16px] pb-[16px]">
              <p className="font-forma-dJRDisplay font-bold text-[24px] leading-[32px] text-text-dark">
                ************************
              </p>
              <Button
                variant="outline"
                onClick={() => setChangePassword(true)}
                className="font-medium"
              >
                Change Password
              </Button>
            </div>
          )}
        </div>
      </div>
      {(changeEmail || changePassword) && (
        <div className="flex md:flex-row gap-[16px] flex-col items-center justify-between mt-[70px]">
          <Button variant="outline" className="md:h-[50px] md:w-[263px] w-full">
            Back to dashboard
          </Button>
          <Button className="md:w-[185px] w-full md:h-[50px]">Save</Button>
        </div>
      )}
      <LogOutModal isOpen={isLogoutOpen} setIsOpen={setIsLogoutOpen} />
    </div>
  );
};

export default Setting;