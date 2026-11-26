import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import { addDays } from "@/shared/lib/date";
import { getClientMembershipStatus } from "../lib/getClientMembershipStatus";
import type { Client, ClientsState } from "./types";

interface MarkVisitPayload {
  clientId: number;
  date: string;
}

interface PurchaseMembershipPayload {
  clientId: number;
  date: string;
  planId: number;
  days: number;
  visits: number | null;
}

const initialState: ClientsState = {
  items: [],
};

const clientSlice = createSlice({
  name: "clients",
  initialState,
  reducers: {
    setClients(state, action: PayloadAction<Client[]>) {
      state.items = action.payload;
    },
    markVisit(state, action: PayloadAction<MarkVisitPayload>) {
      const { clientId, date } = action.payload;
      const client = state.items.find((item) => item.id === clientId);

      if (
        !client?.membership ||
        getClientMembershipStatus(client, date) !== "active" ||
        client.visits.includes(date)
      ) {
        return;
      }

      client.visits.push(date);
      if (client.membership.visitsLeft !== null) {
        client.membership.visitsLeft -= 1;
      }
    },
    purchaseMembership(
      state,
      action: PayloadAction<PurchaseMembershipPayload>,
    ) {
      const { clientId, date, planId, days, visits } = action.payload;
      const client = state.items.find((item) => item.id === clientId);

      if (!client || getClientMembershipStatus(client, date) === "active") {
        return;
      }

      client.membership = {
        planId,
        endDate: addDays(date, days - 1),
        visitsLeft: visits,
      };
    },
  },
});

export const { setClients, markVisit, purchaseMembership } =
  clientSlice.actions;
export const clientReducer = clientSlice.reducer;
