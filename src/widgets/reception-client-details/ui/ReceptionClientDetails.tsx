import { FiCalendar, FiClock, FiPhone } from "react-icons/fi";
import { ClientMembershipStatus, selectClientById } from "@/entities/client";
import { selectPlanById } from "@/entities/plan";
import { MarkVisitButton } from "@/features/mark-visit";
import { SellMembership } from "@/features/sell-membership";
import { formatDisplayDate } from "@/shared/lib/date";
import { useAppSelector } from "@/shared/lib/redux";
import styles from "./ReceptionClientDetails.module.scss";

interface Props {
  clientId: number;
  titleId?: string;
}

export function ReceptionClientDetails({ clientId, titleId }: Props) {
  const client = useAppSelector((state) => selectClientById(state, clientId));
  const plan = useAppSelector((state) =>
    selectPlanById(state, client?.membership?.planId),
  );

  if (!client) return null;

  const visits = [...client.visits].sort((a, b) => b.localeCompare(a));

  return (
    <article className={styles.details}>
      <div className={styles.heading}>
        <h1 id={titleId} tabIndex={-1}>
          {client.name}
        </h1>
        <a
          className={styles.phone}
          href={`tel:${client.phone.replace(/[^+\d]/g, "")}`}
        >
          <FiPhone aria-hidden="true" focusable="false" />
          {client.phone}
        </a>
        <ClientMembershipStatus client={client} />
      </div>

      {client.membership && (
        <dl className={styles.membership}>
          <div>
            <dt>Абонемент</dt>
            <dd>{plan?.title ?? "План недоступен"}</dd>
          </div>
          <div>
            <dt>Осталось занятий</dt>
            <dd>
              {client.membership.visitsLeft === null
                ? "Безлимит"
                : client.membership.visitsLeft}
            </dd>
          </div>
          <div>
            <dt>Действует до</dt>
            <dd className={styles.date}>
              <FiCalendar aria-hidden="true" focusable="false" />
              <time dateTime={client.membership.endDate}>
                {formatDisplayDate(client.membership.endDate)}
              </time>
            </dd>
          </div>
        </dl>
      )}

      <div className={styles.actions}>
        <MarkVisitButton clientId={clientId} />
        <SellMembership clientId={clientId} />
      </div>

      <section
        className={styles.history}
        aria-labelledby={`visits-${clientId}`}
      >
        <h2 id={`visits-${clientId}`} className={styles.historyTitle}>
          <FiClock aria-hidden="true" focusable="false" />
          История посещений
        </h2>
        {visits.length === 0 ? (
          <p className={styles.empty}>Посещений пока нет</p>
        ) : (
          <ul className={styles.visits}>
            {visits.map((date) => (
              <li key={date}>
                <time dateTime={date}>{formatDisplayDate(date)}</time>
              </li>
            ))}
          </ul>
        )}
      </section>
    </article>
  );
}
