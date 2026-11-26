import { FiSearch } from "react-icons/fi";
import { useAppDispatch, useAppSelector } from "@/shared/lib/redux";
import { Input } from "@/shared/ui/input";
import { setQuery } from "../model/searchClientsSlice";
import { selectSearchQuery } from "../model/selectors";
import styles from "./SearchClients.module.scss";

export function SearchClients() {
  const query = useAppSelector(selectSearchQuery);
  const dispatch = useAppDispatch();

  return (
    <div className={styles.search} role="search" aria-label="Поиск клиентов">
      <FiSearch className={styles.icon} aria-hidden="true" focusable="false" />
      <Input
        type="search"
        className={styles.input}
        value={query}
        onChange={(event) => dispatch(setQuery(event.currentTarget.value))}
        placeholder="Имя или телефон"
        aria-label="Имя или телефон клиента"
      />
    </div>
  );
}
