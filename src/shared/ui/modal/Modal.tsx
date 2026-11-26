import { useEffect, useRef, type MouseEvent, type ReactNode } from "react";
import { FiX } from "react-icons/fi";
import { Button } from "../button";
import styles from "./Modal.module.scss";

interface ModalProps {
  open: boolean;
  onClose: () => void;
  children: ReactNode;
  "aria-labelledby": string;
}

export function Modal({
  open,
  onClose,
  children,
  "aria-labelledby": labelledBy,
}: ModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const startedOnBackdrop = useRef(false);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!open || !dialog) return;

    const previousOverflow = document.body.style.overflow;
    dialog.showModal();
    document.body.style.overflow = "hidden";

    return () => {
      dialog.close();
      document.body.style.overflow = previousOverflow;
    };
  }, [open]);

  const isBackdrop = (event: MouseEvent<HTMLDialogElement>) => {
    if (event.target !== event.currentTarget) return false;
    const rect = event.currentTarget.getBoundingClientRect();
    return (
      event.clientX < rect.left ||
      event.clientX > rect.right ||
      event.clientY < rect.top ||
      event.clientY > rect.bottom
    );
  };

  return (
    <dialog
      ref={dialogRef}
      className={styles.modal}
      aria-labelledby={labelledBy}
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onPointerDown={(event) => {
        startedOnBackdrop.current = isBackdrop(event);
      }}
      onClick={(event) => {
        if (startedOnBackdrop.current && isBackdrop(event)) onClose();
        startedOnBackdrop.current = false;
      }}
    >
      <div className={styles.toolbar}>
        <Button
          icon={FiX}
          variant="ghost"
          aria-label="Закрыть карточку"
          onClick={onClose}
        />
      </div>
      {children}
    </dialog>
  );
}
