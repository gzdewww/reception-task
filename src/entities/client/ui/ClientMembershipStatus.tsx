import type { Client } from "../model/types";
import { getClientMembershipStatus } from "../lib/getClientMembershipStatus";
import styles from "./ClientMembershipStatus.module.scss";

const statuses = {
  active: { label: "Активен", className: styles.active },
  expired: { label: "Истёк", className: styles.expired },
  "no visits": { label: "Занятия закончились", className: styles.empty },
  "no membership": { label: "Нет абонемента", className: styles.absent },
};

export function ClientMembershipStatus({ client }: { client: Client }) {
  const { label, className } = statuses[getClientMembershipStatus(client)];

  return <span className={`${styles.badge} ${className}`}>{label}</span>;
}
