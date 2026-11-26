import { configureStore } from "@reduxjs/toolkit";
import { clientReducer } from "@/entities/client";
import { planReducer } from "@/entities/plan";
import { searchClientsReducer } from "@/features/search-clients";
import { clients, plans } from "./data";
import { loadClients, saveClients } from "./storage";

export const store = configureStore({
  reducer: {
    clients: clientReducer,
    plans: planReducer,
    searchClients: searchClientsReducer,
  },
  preloadedState: {
    clients: { items: loadClients() ?? clients },
    plans: { items: plans },
  },
});

let previousClients = store.getState().clients.items;
saveClients(previousClients);

store.subscribe(() => {
  const clients = store.getState().clients.items;
  if (clients === previousClients) return;

  saveClients(clients);
  previousClients = clients;
});

declare global {
  type RootState = ReturnType<typeof store.getState>;
  type AppDispatch = typeof store.dispatch;
}
