import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { SearchClientsState } from "./types";

const initialState: SearchClientsState = {
  query: "",
};

const searchClientsSlice = createSlice({
  name: "searchClients",
  initialState,
  reducers: {
    setQuery(state, action: PayloadAction<string>) {
      state.query = action.payload;
    },
  },
});

export const { setQuery } = searchClientsSlice.actions;
export const searchClientsReducer = searchClientsSlice.reducer;
