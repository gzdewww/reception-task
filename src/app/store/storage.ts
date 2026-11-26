import type { Client } from "@/entities/client";

const STORAGE_KEY = "reception:data:v1";

export function loadClients(): Client[] | undefined {
  try {
    const data = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? "null");
    return Array.isArray(data?.clients) ? data.clients : undefined;
  } catch {
    return undefined;
  }
}

export function saveClients(clients: Client[]): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ clients }));
  } catch {
    return;
  }
}
