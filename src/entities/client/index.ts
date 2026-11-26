export type { Client } from "./model/types";
export {
  clientReducer,
  setClients,
  markVisit,
  purchaseMembership,
} from "./model/clientSlice";
export { selectClients, selectClientById } from "./model/selectors";
export { ClientListItem } from "./ui/ClientListItem";
export { ClientMembershipStatus } from "./ui/ClientMembershipStatus";
export { getClientMembershipStatus } from "./lib/getClientMembershipStatus";
