"use client";
// import React, { useState } from "react";

import api from "@/lib/api";
import { cn } from "@/lib/utils";
import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";
import { z } from "zod";
import { Button } from "../ui/Button";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "../ui/form";
import ShowPass from "../ui/icons/show-pass";
import Input from "../ui/input";

type Props = {
  afterChange?: (t?: string) => void;
  token: string;
  email: string;
};

const schema = z
  .object({
    password: z.string().min(8, "Password must be at least 8 characters"),
    confirmPassword: z
      .string()
      .min(8, "Confirm Password must be at least 8 characters"),
  })
  .refine((d) => d.password === d.confirmPassword, {
    path: ["confirmPassword"],
    message: "Passwords do not match",
  });

type FormData = z.infer<typeof schema>;

const NewPasswordModalContent = ({ afterChange, token, email }: Props) => {
  console.log(afterChange, token, email);
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const form = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: { password: "", confirmPassword: "" },
  });

  const onSubmit = async ({ password }: FormData) => {
    try {
      setLoading(true);
      await api.post("/auth/reset-password", { token, password });
      toast.success("Password changed successfully");
      afterChange?.();
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
    } catch (err: any) {
      toast.error(err?.message || "Failed to change password");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <div className="flex flex-col">
        <div className="md:mb-[38px] mb-[24px]">
          <h4 className="font-forma-dJRDisplay font-medium md:text-[32px] text-[24px] md:leading-[48px] leading-[32px] text-text-dark text-center">
            Create New Password
          </h4>
        </div>

        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)}>
            <div className="flex flex-col md:gap-[20px] gap-[16px]">
              <FormField
                control={form.control}
                name="password"
                render={({ field, fieldState }) => (
                  <FormItem>
                    <FormLabel>Enter New Password</FormLabel>
                    <FormControl>
                      <div className="relative flex items-center justify-end">
                        <Input
                          {...field}
                          placeholder="New Password"
                          type={showNewPassword ? "text" : "password"}
                          className={cn("", {
                            "border-red-500": fieldState.error,
                          })}
                        />
                        <div className="absolute right-0 md:py-[18px] py-[12px] pr-[16px] flex items-center justify-center">
                          <button
                            type="button"
                            className="cursor-pointer"
                            onClick={() => setShowNewPassword(!showNewPassword)}
                          >
                            <ShowPass className="w-[24px] h-[24px] text-[#142D56]" />
                          </button>
                        </div>
                      </div>
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="confirmPassword"
                render={({ field, fieldState }) => (
                  <FormItem>
                    <FormLabel>Confirm New Password</FormLabel>
                    <FormControl>
                      <div className="relative flex items-center justify-end">
                        <Input
                          {...field}
                          placeholder="Confirm Password"
                          type={showConfirmPassword ? "text" : "password"}
                          className={cn("", {
                            "border-red-500": fieldState.error,
                          })}
                        />
                        <div className="absolute right-0 md:py-[18px] py-[12px] pr-[16px] flex items-center justify-center">
                          <button
                            type="button"
                            className="cursor-pointer"
                            onClick={() =>
                              setShowConfirmPassword(!showConfirmPassword)
                            }
                          >
                            <ShowPass className="w-[24px] h-[24px] text-[#142D56]" />
                          </button>
                        </div>
                      </div>
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>
            <div className="md:mt-[32px] mt-[20px] w-full">
              <Button
                type="submit"
                className="font-medium w-full"
                disabled={loading}
              >
                {loading ? "Reset..." : "Reset Password"}
              </Button>
            </div>
          </form>
        </Form>
      </div>
    </>
  );
};

export default NewPasswordModalContent;
