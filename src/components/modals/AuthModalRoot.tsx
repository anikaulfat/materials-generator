"use client";
import AuthenticationModal from "./AuthenticationModal";
import { useAuthModal } from "@/store/useAuthModal";

export default function AuthModalRoot() {
  const { open, type, closeModal } = useAuthModal();
  return (
    <AuthenticationModal isOpen={open} type={type} onOpenChange={closeModal} />
  );
}
