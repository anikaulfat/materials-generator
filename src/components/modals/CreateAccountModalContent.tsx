"use client";

import { useState } from "react";
import { Button } from "../ui/Button";

import api from "@/lib/api";
import { cn } from "@/lib/utils";
import { useAuthModal } from "@/store/useAuthModal";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";
import { z } from "zod";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "../ui/form";
import GoogleIcon from "../ui/icons/google-icon";
import VerifyEmailModalContent from "./VerifyEmailModalContent";
import Input from "../ui/input";

const createAccountSchema = z
  .object({
    name: z.string().min(1, "Name is required"),
    email: z.string().email("Invalid email format").min(1, "Email is required"),
    password: z
      .string()
      .min(8, "Password must be at least 8 characters long")
      .min(1, "Password is required"),
    confirmPassword: z
      .string()
      .min(8, "Confirm Password must be at least 8 characters long")
      .min(1, "Confirm Password is required"),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Confirm Password don't match",
    path: ["confirmPassword"],
  });

type CreateAccountFormData = z.infer<typeof createAccountSchema>;

const CreateAccountModalContent = () => {
  const [loading, setLoading] = useState(false);
  const { openModal } = useAuthModal();

  const form = useForm<CreateAccountFormData>({
    resolver: zodResolver(createAccountSchema),
    defaultValues: {
      name: "",
      email: "",
      password: "",
      confirmPassword: "",
    },
  });

  const [isAbleToVerify, setAbleToVerify] = useState(false);

  const onSubmit = async ({...payload}: CreateAccountFormData) => {
    try {
      setLoading(true);
      await api.post("/auth/signup", payload);
      toast.success("Account created");
      setAbleToVerify(true);
      setLoading(false);
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
    } catch (err: any) {
      toast.error(err.message);
      setLoading(false);
    }
  };

  if (isAbleToVerify) {
    return (
      <VerifyEmailModalContent
        email={form.watch("email")}
        type="verify_email"
        onVerify={() => openModal("login")}
      />
    );
  }

  return (
    <div className="flex flex-col">
      <div className="md:mb-[24px] mb-[20px]">
        <p className="font-forma-dJRDisplay font-medium md:text-[32px] text-[24px] md:leading-[48px] leading-[32px] text-text-dark text-center">
          Create Account
        </p>
      </div>
      <Button
        variant="outline"
        className="w-full gap-[10px] font-medium"
        onClick={() =>
          (window.location.href = `${process.env.NEXT_PUBLIC_SERVER_URL}/api/auth/google`)
        }
      >
        <GoogleIcon />
        Continue with Google
      </Button>
      <hr className="md:my-[24px] my-[20px] border-t border-[#E0E0E0]" />

      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)}>
          <div className="flex flex-col md:gap-[20px] gap-[16px]">
            <FormField
              control={form.control}
              name="name"
              render={({ field, fieldState }) => (
                <FormItem>
                  <FormLabel>Name</FormLabel>
                  <FormControl>
                    <Input
                      {...field}
                      placeholder="Enter Your Name"
                      type="text"
                      className={cn("", {
                        "border-red-500": fieldState.error,
                      })}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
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
            <div className="grid md:grid-cols-2 md:gap-[20px] gap-[16px]">
              <FormField
                control={form.control}
                name="password"
                render={({ field, fieldState }) => (
                  <FormItem>
                    <FormLabel>Password</FormLabel>
                    <FormControl>
                      <Input
                        {...field}
                        placeholder="Enter Password"
                        type="text"
                        className={cn("", {
                          "border-red-500": fieldState.error,
                        })}
                      />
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
                    <FormLabel>Confirm Password</FormLabel>
                    <FormControl>
                      <Input
                        {...field}
                        placeholder="Enter Confirm Password"
                        type="text"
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
          </div>
          <div className="md:mt-[32px] mt-[20px]">
            <Button className="w-full font-medium" disabled={loading}>
              {loading ? <span>Loading...</span> : "Continue"}
            </Button>
          </div>
          <div className="md:mt-[30px] mt-[20px] flex items-center justify-center">
            <div className="font-forma-dJRDisplay font-bold text-[24px] leading-[32px]">
              Already have an account?{" "}
              <button
                onClick={() => openModal("login")}
                type="button"
                className="underline text-[#3A64A3] cursor-pointer"
              >
                Sign In
              </button>
            </div>
          </div>
        </form>
      </Form>
    </div>
  );
};

export default CreateAccountModalContent;
