import type { ComponentPropsWithoutRef } from "react";
import type { IconType } from "react-icons";
import styles from "./Button.module.scss";

interface ButtonProps extends ComponentPropsWithoutRef<"button"> {
  variant?:
    | "primary"
    | "secondary"
    | "danger"
    | "success"
    | "warning"
    | "info"
    | "ghost";
  icon?: IconType;
  iconPosition?: "left" | "right";
}

export function Button({
  variant = "primary",
  icon: Icon,
  iconPosition = "left",
  type = "button",
  className = "",
  children,
  ...props
}: ButtonProps) {
  const hasText =
    children !== undefined &&
    children !== null &&
    children !== false &&
    children !== "";
  const icon = Icon ? (
    <Icon className={styles.icon} aria-hidden="true" focusable="false" />
  ) : null;

  return (
    <button
      {...props}
      type={type}
      className={[
        styles.button,
        styles[variant],
        Icon && !hasText ? styles.iconOnly : "",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
    >
      {iconPosition === "left" && icon}
      {children}
      {iconPosition === "right" && icon}
    </button>
  );
}
