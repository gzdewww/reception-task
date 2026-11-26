import { FiCheck } from "react-icons/fi";
import {
  getClientMembershipStatus,
  markVisit,
  selectClientById,
} from "@/entities/client";
import { formatDate } from "@/shared/lib/date";
import { useAppDispatch, useAppSelector } from "@/shared/lib/redux";
import { Button } from "@/shared/ui/button";
import styles from "./MarkVisitButton.module.scss";

interface MarkVisitButtonProps {
  clientId: number;
}

export default function MarkVisitButton({ clientId }: MarkVisitButtonProps) {
  const hintId = `visit-hint-${clientId}`;
  const dispatch = useAppDispatch();
  const client = useAppSelector((state) => selectClientById(state, clientId));
  const today = formatDate(new Date());

  if (!client) return null;

  const isActive = getClientMembershipStatus(client, today) === "active";
  const hasVisitedToday = client.visits.includes(today);
  const hint = hasVisitedToday
    ? "Посещение сегодня уже отмечено"
    : !isActive
      ? "Нет активного абонемента"
      : null;

  return (
    <div className={styles.visit}>
      <Button
        icon={FiCheck}
        variant="primary"
        disabled={!isActive || hasVisitedToday}
        aria-describedby={hint ? hintId : undefined}
        onClick={() =>
          dispatch(markVisit({ clientId, date: formatDate(new Date()) }))
        }
      >
        Отметить посещение
      </Button>
      <p id={hintId} className={styles.hint} role="status">
        {hint}
      </p>
    </div>
  );
}
