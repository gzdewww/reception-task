import { createSelector } from "@reduxjs/toolkit";
import { selectClients } from "@/entities/client";
import type { SearchClientsState } from "./types";

export const selectSearchQuery = (state: {
  searchClients: SearchClientsState;
}) => state.searchClients.query;

export const selectFilteredClients = createSelector(
  [selectClients, selectSearchQuery],
  (clients, query) => {
    const term = query.trim().toLocaleLowerCase("ru-RU");
    if (!term) return clients;

    const phoneTerm = /^[+\d\s()-]+$/.test(term) ? term.replace(/\D/g, "") : "";
    return clients.filter(
      (client) =>
        client.name.toLocaleLowerCase("ru-RU").includes(term) ||
        (phoneTerm !== "" &&
          client.phone.replace(/\D/g, "").includes(phoneTerm)),
    );
  },
);
