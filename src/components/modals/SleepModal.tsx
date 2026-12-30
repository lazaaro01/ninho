import type { NinhoViewModel } from "../../application/viewModel";
import Field from "../../components/Field";
import Note from "../../components/Note";
import { uid } from "../../domain/children";
import { today } from "../../domain/dates";

export default function SleepModal({ model }: { model: NinhoViewModel }) {
  const { modal, child, edit, saved, submit, str, saveButton } = model;
  if (!modal) return null;
  return (
    <>
      {modal.type === "sleep" && (
        <form
          className="grid gap-3"
          onSubmit={submit((d) => {
            edit((c) => ({
              ...c,
              sleep: [
                ...c.sleep,
                {
                  id: uid(),
                  date: str(d, "date"),
                  hours: Number(str(d, "hours")),
                  notes: str(d, "notes"),
                },
              ],
            }));
            saved("Sono registrado.");
          })}
        >
          <Field
            name="date"
            label="Data"
            type="date"
            value={today()}
            min={child.birth}
            max={today()}
            required
          />
          <Field
            name="hours"
            label="Duração em horas"
            type="number"
            min="0.1"
            max="24"
            step="0.1"
            required
          />
          <Note />
          {saveButton("Salvar registro")}
        </form>
      )}
    </>
  );
}
