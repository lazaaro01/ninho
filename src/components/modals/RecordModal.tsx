import type { NinhoViewModel } from "../../application/viewModel";
import Field from "../../components/Field";
import Note from "../../components/Note";
import { field } from "../../components/theme";
import { ageTitle, today } from "../../domain/dates";
import { doses } from "../../pni";

export default function RecordModal({ model }: { model: NinhoViewModel }) {
  const {
    modal,
    recordDose,
    setRecordDose,
    child,
    edit,
    saved,
    currentRecord,
    submit,
    str,
    image,
    saveButton,
  } = model;
  if (!modal) return null;
  return (
    <>
      {modal.type === "record" && (
        <form
          className="grid gap-3"
          onSubmit={submit(async (d) => {
            if (!recordDose) throw Error("Selecione a dose aplicada.");
            const proof = await image(d, "proof");
            edit((c) => ({
              ...c,
              entries: {
                ...c.entries,
                [recordDose]: {
                  date: str(d, "date"),
                  place: str(d, "place"),
                  professional: str(d, "professional"),
                  notes: str(d, "notes"),
                  proof: proof || c.entries[recordDose]?.proof,
                },
              },
            }));
            saved("Aplicação salva na caderneta.");
          })}
        >
          <label className="grid gap-1.5 text-sm font-bold">
            Vacina e dose
            <select
              name="dose"
              className={field}
              required
              value={recordDose}
              onChange={(e) => setRecordDose(e.target.value)}
            >
              <option value="">Selecione uma dose</option>
              {doses.map((v) => (
                <option key={v.id} value={v.id}>
                  {v.name} · {v.dose} · {ageTitle(v.age)}
                  {child.entries[v.id] ? " (registrada)" : ""}
                </option>
              ))}
            </select>
          </label>
          <div key={recordDose} className="grid gap-3">
            <Field
              name="date"
              label="Data da aplicação"
              type="date"
              value={currentRecord?.date || today()}
              min={child.birth}
              max={today()}
              required
            />
            <Field name="place" label="Local de aplicação" value={currentRecord?.place} />
            <Field
              name="professional"
              label="Profissional (opcional)"
              value={currentRecord?.professional}
            />
            <Note value={currentRecord?.notes} />
            <label className="grid gap-1.5 text-sm font-bold">
              Foto do comprovante (opcional)
              <input
                name="proof"
                type="file"
                accept="image/png,image/jpeg,image/webp,image/gif"
                className={field}
              />
              {currentRecord?.proof && "Já há uma foto vinculada."}
            </label>
          </div>
          {saveButton("Salvar aplicação")}
        </form>
      )}
    </>
  );
}
