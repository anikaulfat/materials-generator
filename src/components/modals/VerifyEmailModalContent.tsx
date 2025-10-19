"use client";

import api from "@/lib/api";
import { cn } from "@/lib/utils";
import { zodResolver } from "@hookform/resolvers/zod";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";
import { z } from "zod";
import { Button } from "../ui/Button";
import { Form, FormControl, FormField, FormItem, FormMessage } from "../ui/form";
import Input from "../ui/input";

const verifySchema = z.object({
  code: z.string().length(6, "Code must be 6 digits"),
});

type VerifyFormData = z.infer<typeof verifySchema>;

type Props = {
  email: string;
  type: "verify_email" | "reset_password";
  onVerify?: (t?: string) => void;
};

const VerifyEmailModalContent = ({ email, type, onVerify }: Props) => {
  const [loading, setLoading] = useState(false);
  const [resendCooldown, setResendCooldown] = useState(60);

  const form = useForm<VerifyFormData>({
    resolver: zodResolver(verifySchema),
    defaultValues: {
      code: "",
    },
  });

  const onSubmit = async (data: VerifyFormData) => {
    try {
      setLoading(true);
      const { data: res } = await api.post("/auth/verify", {
        email,
        code: data.code,
        type,
      });
      toast.success("Email verified successfully");
      await onVerify?.(res.token);
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
    } catch (err: any) {
      toast.error(err?.message || "Verification failed");
    } finally {
      setLoading(false);
    }
  };

  const onResendCode = async () => {
    if (resendCooldown > 0) return;

    try {
      await api.post("/auth/resend-email", {
        email,
        type,
      });
      toast.success("Email resent");
      setResendCooldown(60);
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
    } catch (err: any) {
      toast.error(err?.response?.data?.message || "Failed to resend email");
    }
  };

  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (resendCooldown > 0) {
      timer = setInterval(() => {
        setResendCooldown((prev) => {
          if (prev <= 1) clearInterval(timer);
          return prev - 1;
        });
      }, 1000);
    }
    return () => clearInterval(timer);
  }, [resendCooldown]);

  return (
    <div className="flex flex-col">
      <div className="md:mb-[24px] mb-[20px] flex flex-col gap-[10px]">
        <h5 className="font-forma-dJRDisplay font-medium md:text-[32px] text-[24px] md:leading-[48px] leading-[32px] text-text-dark text-center">
          Verify Your Email
        </h5>
        <p className="font-arial font-medium text-[16px] leading-[20px] text-text-light text-center">
          You&apos;re almost there! We sent an email to{" "}
          <span className="text-text-dark font-semibold">{email}</span>
        </p>
        <p className="font-arial font-medium text-[16px] leading-[20px] text-text-dark text-center">
          Enter the 6-digit code sent to your email address.
        </p>
      </div>

      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)}>
          <div>
            <FormField
              control={form.control}
              name="code"
              render={({ field, fieldState }) => (
                <FormItem>
                  {/* <FormLabel>Email</FormLabel> */}
                  <FormControl>
                    <Input
                      {...field}
                      placeholder="Enter your 6-digit code"
                      type="text"
                      maxLength={6}
                      className={cn("", {
                        "border-red-500": fieldState.error,
                      })}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>
          <div className="md:mt-[32px] mt-[20px]">
            <Button className="w-full" disabled={loading}>
              {loading ? "Verifying..." : "Verify"}
            </Button>
          </div>
          <div className="mt-4 text-center text-[16px] font-arial font-medium">
            Didn’t get a code?{" "}
            <span
              className={cn("cursor-pointer underline", {
                "text-[#142C55]": resendCooldown === 0,
                "text-gray-400 cursor-not-allowed": resendCooldown > 0,
              })}
              onClick={onResendCode}
            >
              {resendCooldown > 0 ? `Resend in ${resendCooldown}s` : "Resend"}
            </span>
          </div>
        </form>
      </Form>
    </div>
  );
};

export default VerifyEmailModalContent;
