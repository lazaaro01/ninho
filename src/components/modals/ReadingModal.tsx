import type { NinhoViewModel } from "../../application/viewModel";
import Field from "../../components/Field";
import { uid } from "../../domain/children";
import { today } from "../../domain/dates";

export default function ReadingModal({ model }: { model: NinhoViewModel }) {
  const { modal, child, go, edit, saved, submit, str, saveButton } = model;
  if (!modal) return null;
  return (
    <>
      {modal.type === "reading" && (
        <form
          className="grid gap-3"
          onSubmit={submit((d) => {
            edit((c) => ({
              ...c,
              readings: [
                ...c.readings,
                {
                  id: uid(),
                  date: str(d, "date"),
                  weight: Number(str(d, "weight")),
                  height: Number(str(d, "height")),
                },
              ],
            }));
            saved("Medição registrada.");
            go("growth");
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
          <div className="grid grid-cols-2 gap-2">
            <Field
              name="weight"
              label="Peso (kg)"
              type="number"
              min="0.1"
              step="0.01"
              max="500"
              required
            />
            <Field
              name="height"
              label="Altura (cm)"
              type="number"
              min="1"
              step="0.1"
              max="300"
              required
            />
          </div>
          {saveButton("Salvar medição")}
        </form>
      )}
    </>
  );
}
