import { field } from "./theme";

export default function Note({ value, label = "Observações" }: { value?: string; label?: string }) {
  return (
    <label className="grid gap-1.5 text-sm font-bold">
      {label}
      <textarea className={field} name="notes" rows={2} defaultValue={value} />
    </label>
  );
}
