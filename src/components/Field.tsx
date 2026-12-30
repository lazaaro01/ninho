import { field } from "./theme";

export default function Field({
  name,
  label,
  type = "text",
  value,
  required,
  min,
  max,
  step,
}: {
  name: string;
  label: string;
  type?: string;
  value?: string | number;
  required?: boolean;
  min?: string | number;
  max?: string | number;
  step?: string;
}) {
  return (
    <label className="grid gap-1.5 text-sm font-bold">
      {label}
      <input
        className={field}
        name={name}
        type={type}
        defaultValue={value}
        required={required}
        min={min}
        max={max}
        step={step}
      />
    </label>
  );
}
