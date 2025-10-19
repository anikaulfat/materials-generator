"use client";
import { createSlice, PayloadAction } from "@reduxjs/toolkit";

export interface Material {
  id: string;
  title: string;
  type: string;
  status: string;
  tags: string[];
  createdAt: string;
}

interface MaterialsState {
  items: Material[];
}

const initialState: MaterialsState = {
  items: [],
};

const materialsSlice = createSlice({
  name: "materials",
  initialState,
  reducers: {
    setMaterials(state, action: PayloadAction<Material[]>) {
      state.items = action.payload;
    },
    addMaterial(state, action: PayloadAction<Material>) {
      state.items.unshift(action.payload);
    },
    updateMaterial(state, action: PayloadAction<Material>) {
      const idx = state.items.findIndex((m) => m.id === action.payload.id);
      if (idx !== -1) state.items[idx] = action.payload;
    },
    deleteMaterial(state, action: PayloadAction<string>) {
      state.items = state.items.filter((m) => m.id !== action.payload);
    },
  },
});

export const { setMaterials, addMaterial, updateMaterial, deleteMaterial } =
  materialsSlice.actions;
export default materialsSlice.reducer;
