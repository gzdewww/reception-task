export interface Membership {
  planId: number;
  endDate: string;
  visitsLeft: number | null;
}

export type MembershipStatus =
  "active" | "expired" | "no membership" | "no visits";

export interface Client {
  id: number;
  name: string;
  phone: string;
  membership: Membership | null;
  visits: string[];
}

export interface ClientsState {
  items: Client[];
}
