import { ClientListItem } from "@/entities/client";
import { selectFilteredClients } from "@/features/search-clients";
import { useAppSelector } from "@/shared/lib/redux";
import styles from "./ReceptionClientList.module.scss";

interface ReceptionClientListProps {
  onSelect: (clientId: number) => void;
  selectedClientId: number | null;
}

export function ReceptionClientList({
  onSelect,
  selectedClientId,
}: ReceptionClientListProps) {
  const clients = useAppSelector(selectFilteredClients);

  if (clients.length === 0) {
    return (
      <p className={styles.empty} role="status">
        Клиенты не найдены
      </p>
    );
  }

  return (
    <ul className={styles.list}>
      {clients.map((client) => (
        <ClientListItem
          key={client.id}
          client={client}
          onSelect={onSelect}
          isSelected={client.id === selectedClientId}
        />
      ))}
    </ul>
  );
}
