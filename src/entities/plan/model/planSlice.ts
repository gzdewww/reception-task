import { createSlice } from "@reduxjs/toolkit";
import type { PlansState } from "./types";

const initialState: PlansState = { items: [] };

const planSlice = createSlice({
  name: "plans",
  initialState,
  reducers: {},
});

export const planReducer = planSlice.reducer;
