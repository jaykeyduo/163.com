import { displayValue } from "../lib/escape";
import type { FieldKind, HeadField } from "../lib/types";

interface Props {
  field?: HeadField;
  label?: string;
  onChange?: (value: string) => void;
  wide?: boolean;
}

const KIND_TITLE: Record<FieldKind, string> = {
  required: "必填",
  system: "返填",
  optional: "选填",
};

export function Field({ field, label, onChange, wide }: Props) {
  if (!field) return null;
  const shown = displayValue(field.value);
  return (
    <label className={`sw-cell ${wide ? "wide" : ""}`}>
      <span className="sw-lab">
        {label ?? field.name}
        <i>{KIND_TITLE[field.kind]}</i>
      </span>
      <input
        className={`sw-f ${field.kind === "required" ? "req" : field.kind === "system" ? "sys" : "opt"}`}
        value={shown}
        readOnly={field.kind === "system" || !onChange}
        onChange={(event) => onChange?.(event.target.value)}
        aria-label={label ?? field.name}
      />
    </label>
  );
}
