"use client";

import { useAppDispatch, useAppSelector } from "./hooks";
import { openModal, closeModal, setModalType } from "./authModalSlice";

export function useAuthModal() {
  const dispatch = useAppDispatch();
  const { open, type } = useAppSelector((s) => s.authModal);

  return {
    open,
    type,
    openModal: (t: string) => dispatch(openModal(t)),
    closeModal: () => dispatch(closeModal()),
    setType: (t: string) => dispatch(setModalType(t)),
  };
}
