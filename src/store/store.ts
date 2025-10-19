"use client";

import { configureStore } from "@reduxjs/toolkit";
import authReducer from "./authSlice";
import materialsReducer from "./materialsSlice";
import authModalReducer from "./authModalSlice";

export const store = configureStore({
  reducer: {
    auth: authReducer,
    materials: materialsReducer,
    authModal: authModalReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
