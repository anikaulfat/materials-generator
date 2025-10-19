"use client";
import { Provider } from "react-redux";
import { store } from "@/store/store";

import React, { ReactNode, Suspense } from "react";
import { Toaster } from "react-hot-toast";
import AuthHeader from "./AuthHeader";
import AuthModalRoot from "../modals/AuthModalRoot";

type Props = {
  children: ReactNode;
};

function Wrapper({ children }: Props) {
  return (
    <Suspense fallback={<div>Loading…</div>}>
      <Provider store={store}>
        <Toaster />
        <AuthHeader />
        <AuthModalRoot />
        {children}
      </Provider>
    </Suspense>
  );
}

export default Wrapper;
