import { useState, useSyncExternalStore } from "react";
import { SearchClients } from "@/features/search-clients";
import { Modal } from "@/shared/ui/modal";
import { ReceptionClientList } from "@/widgets/reception-client-list";
import { ReceptionClientDetails } from "@/widgets/reception-client-details";
import styles from "./ReceptionPage.module.scss";

const mobileQuery = "(max-width: 48rem)";

function subscribeToViewport(onChange: () => void) {
  const media = window.matchMedia(mobileQuery);
  media.addEventListener("change", onChange);
  return () => media.removeEventListener("change", onChange);
}

function getIsMobile() {
  return window.matchMedia(mobileQuery).matches;
}

export function ReceptionPage() {
  const [clientId, setClientId] = useState<number | null>(null);
  const titleId = `client-${clientId}`;
  const isMobile = useSyncExternalStore(
    subscribeToViewport,
    getIsMobile,
    () => false,
  );

  const details =
    clientId !== null ? (
      <ReceptionClientDetails
        key={clientId}
        clientId={clientId}
        titleId={titleId}
      />
    ) : null;

  return (
    <main className={styles.layout}>
      <section className={styles.panel} aria-label="Список клиентов">
        <SearchClients />
        <ReceptionClientList
          selectedClientId={clientId}
          onSelect={setClientId}
        />
      </section>
      {isMobile ? (
        details && (
          <Modal
            open
            onClose={() => setClientId(null)}
            aria-labelledby={titleId}
          >
            {details}
          </Modal>
        )
      ) : (
        <section className={styles.panel} aria-label="Карточка клиента">
          {details ?? (
            <div className={styles.empty}>
              <h2>Выберите клиента</h2>
              <p>
                Нажмите на клиента в списке слева, чтобы открыть его карточку.
              </p>
            </div>
          )}
        </section>
      )}
    </main>
  );
}
