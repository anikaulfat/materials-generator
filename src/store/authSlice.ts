"use client";

import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { UserType } from "@/lib/types";

type AuthState = {
  user: UserType | null;
};

const initialState: AuthState = {
  user: null,
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    setUser(state, action: PayloadAction<UserType | null>) {
      state.user = action.payload;
    },
  },
});

export const { setUser } = authSlice.actions;
export default authSlice.reducer;
