import { FiPhone } from "react-icons/fi";
import type { Client } from "../model/types";
import { ClientMembershipStatus } from "./ClientMembershipStatus";
import styles from "./ClientListItem.module.scss";

interface ClientListItemProps {
  client: Client;
  onSelect: (clientId: number) => void;
  isSelected: boolean;
}

export function ClientListItem({
  client,
  onSelect,
  isSelected,
}: ClientListItemProps) {
  return (
    <li>
      <button
        type="button"
        className={styles.item}
        onClick={() => onSelect(client.id)}
        aria-pressed={isSelected}
      >
        <span className={styles.name}>{client.name}</span>
        <span className={styles.phone}>
          <FiPhone aria-hidden="true" focusable="false" />
          {client.phone}
        </span>
        <ClientMembershipStatus client={client} />
      </button>
    </li>
  );
}
