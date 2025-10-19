"use client";
import { createSlice, PayloadAction } from "@reduxjs/toolkit";

interface AuthModalState {
  type: string | null;
  open: boolean;
}

const initialState: AuthModalState = { type: null, open: false };

const authModalSlice = createSlice({
  name: "authModal",
  initialState,
  reducers: {
    openModal(state, action: PayloadAction<string>) {
      state.type = action.payload;
      state.open = true;
    },
    closeModal(state) {
      state.open = false;
      state.type = null;
    },
    setModalType(state, action: PayloadAction<string>) {
      state.type = action.payload;
    },
  },
});

export const { openModal, closeModal, setModalType } = authModalSlice.actions;
export default authModalSlice.reducer;
