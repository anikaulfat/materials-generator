"use client";

import api from "@/lib/api";
import { cn } from "@/lib/utils";
import { useAuthModal } from "@/store/useAuthModal";
import { zodResolver } from "@hookform/resolvers/zod";
import { setCookie } from "cookies-next";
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
import EmailIcon from "../ui/icons/email-icon";
import GoogleIcon from "../ui/icons/google-icon";
import Input from "../ui/input";

const loginSchema = z.object({
  email: z.string().email("Invalid email format").nonempty("Email is required"),
  password: z
    .string()
    .min(8, "Password must be at least 8 characters long")
    .nonempty("Password is required"),
});

type LoginFormData = z.infer<typeof loginSchema>;

const LoginModalContent = () => {
  const [loading, setLoading] = useState(false);

  const form = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  const { closeModal, openModal } = useAuthModal();

  const onSubmit = async (d: LoginFormData) => {
    try {
      setLoading(true);
      const { data } = await api.post("/auth/login", d);
      toast.success("Login sucessfull");
      setCookie("auth", data.token);
      setLoading(false);
      closeModal();
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
    } catch (err: any) {
      toast.error(err.message);
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col">
      <div className="md:mb-[24px] mb-[20px]">
        <h4 className="font-forma-dJRDisplay font-medium md:text-[32px] text-[24px] md:leading-[48px] leading-[32px] text-text-dark text-center">
          Sign in
        </h4>
      </div>

      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)}>
          <div className="flex flex-col md:gap-[20px] gap-[16px]">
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
          </div>
          <div className="mt-[16px] flex items-center justify-end">
            <p
              onClick={() => openModal("forgot")}
              className="text-right cursor-pointer md:text-[20px] text-[16px] font-forma-dJRDisplay font-medium leading-[24px] text-[#3A64A3]"
            >
              Forgot Password?
            </p>
          </div>
          <div className="md:mt-[32px] mt-[20px]">
            <Button className="w-full font-medium" disabled={loading}>
              {loading ? <span>Loading...</span> : "Sign in"}
            </Button>
          </div>
          <hr className="border-t border-[#E0E0E0] md:m-[24px_0] m-[20px_0]" />
          <div className="w-full">
            <h5 className="text-center md:text-[24px] text-[20px] md:leading-[32px] leading-[24px] font-forma-dJRDisplay text-text-dark font-medium md:mb-[24px] mb-[20px]">
              Don&apos;t have an account?
            </h5>

            <div className="flex flex-col gap-[16px]">
              <Button
                variant="outline"
                className="font-medium"
                onClick={() =>
                  (window.location.href = `${process.env.NEXT_PUBLIC_SERVER_URL}/api/auth/google`)
                }
              >
                <GoogleIcon className="mr-[10px]" /> Continue With Google
              </Button>
              <Button
                variant="outline"
                onClick={() => openModal("signup")}
                className="font-medium"
              >
                <EmailIcon className="mr-[10px]" /> Sign Up With Email
              </Button>
            </div>
          </div>
        </form>
      </Form>
    </div>
  );
};

export default LoginModalContent;
