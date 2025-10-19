"use client";

import api from "@/lib/api";
import { cn } from "@/lib/utils";
import { useAuthModal } from "@/store/useAuthModal";
import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";
import { z } from "zod";
import { Button } from "../ui/Button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "../ui/form";
import Input from "../ui/input";
import NewPasswordModalContent from "./NewPasswordModalContent";
import VerifyEmailModalContent from "./VerifyEmailModalContent";

const forgetPasswordSchema = z.object({
  email: z
    .string()
    .email("Invalid email format")
    .nonempty("Email is required")
    .min(5, "Email must be at least 5 characters long"),
});

type ForgetPasswordFormData = z.infer<typeof forgetPasswordSchema>;

const ForgetPasswordModalContent = () => {
  const form = useForm<ForgetPasswordFormData>({
    resolver: zodResolver(forgetPasswordSchema),
    defaultValues: {
      email: "",
    },
  });

  const { openModal } = useAuthModal();

  const [loading, setLoading] = useState(false);
  const [isAbleToVerify, setAbleToVerify] = useState(false);

  const onSubmit = async (d: ForgetPasswordFormData) => {
    try {
      await api.post("/auth/forgot-password", d);
      toast.success("Login sucessfull");
      setLoading(false);
      setAbleToVerify(true);
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
    } catch (err: any) {
      toast.error(err.message);
      setLoading(false);
    }
  };

  const [changePasswordToken, setChangePasswordToken] = useState<string>();

  const afterVerify = async (t?: string) => {
    setChangePasswordToken(t);
  };

  if (changePasswordToken) {
    return (
      <NewPasswordModalContent
        email={form.watch("email")}
        token={changePasswordToken}
        afterChange={() => {
          openModal("login");
        }}
      />
    );
  }

  if (isAbleToVerify) {
    return (
      <VerifyEmailModalContent
        email={form.watch("email")}
        type="reset_password"
        onVerify={afterVerify}
      />
    );
  }

  return (
    <div className="flex flex-col gap-[24px] md:gap-[38px]">
      <div className="flex justify-center">
        <h4 className="font-forma-dJRDisplay font-medium md:text-[32px] text-[24px] md:leading-[48px] leading-[32px] text-text-dark text-center">
          Forget Password
        </h4>
      </div>

      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)}>
          <div className="flex flex-col gap-[20px]">
            <FormField
              control={form.control}
              name="email"
              render={({ field, fieldState }) => (
                <FormItem>
                  <FormLabel>Email</FormLabel>
                  <FormControl>
                    <Input
                      {...field}
                      placeholder="example@mail.com"
                      type="email"
                      className={cn("", {
                        "border-red-500": fieldState.error,
                      })}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <Button type="submit" disabled={loading} className="font-medium">
              {loading ? "Sending..." : "Continue"}
            </Button>
          </div>
        </form>
      </Form>
    </div>
  );
};

export default ForgetPasswordModalContent;
