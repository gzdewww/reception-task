import type { ComponentPropsWithoutRef } from "react";
import styles from "./Select.module.scss";

interface SelectProps extends ComponentPropsWithoutRef<"select"> {
  options: string[];
  placeholder?: string;
}

export function Select({
  className = "",
  options,
  placeholder,
  ...props
}: SelectProps) {
  return (
    <select
      {...props}
      className={[styles.select, className].filter(Boolean).join(" ")}
    >
      {placeholder !== undefined && (
        <option value="" disabled>
          {placeholder}
        </option>
      )}
      {options.map((option) => (
        <option key={option} value={option}>
          {option}
        </option>
      ))}
    </select>
  );
}
