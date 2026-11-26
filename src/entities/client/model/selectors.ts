import type { ClientsState } from "./types";

type StateWithClients = { clients: ClientsState };

export const selectClients = (state: StateWithClients) => state.clients.items;

export const selectClientById = (state: StateWithClients, clientId: number) =>
  selectClients(state).find((client) => client.id === clientId);
