import type { NinhoViewModel } from "../../application/viewModel";
import Field from "../../components/Field";
import Note from "../../components/Note";
import { field } from "../../components/theme";
import { uid } from "../../domain/children";
import { today } from "../../domain/dates";

export default function VisitModal({ model }: { model: NinhoViewModel }) {
  const { modal, go, edit, saved, currentVisit, submit, str, saveButton } = model;
  if (!modal) return null;
  return (
    <>
      {modal.type === "visit" && (
        <form
          className="grid gap-3"
          onSubmit={submit((d) => {
            const title = str(d, "title"),
              professional = str(d, "professional");
            if (!title || !professional) throw Error("Informe especialidade e profissional.");
            const v = {
              id: currentVisit?.id || uid(),
              title,
              professional,
              date: str(d, "date"),
              time: str(d, "time"),
              place: str(d, "place"),
              notes: str(d, "notes"),
              reminder: str(d, "reminder"),
            };
            edit((c) => ({ ...c, visits: [...c.visits.filter((x) => x.id !== v.id), v] }));
            saved("Consulta salva.");
            go("visits");
          })}
        >
          <Field name="title" label="Especialidade" value={currentVisit?.title} required />
          <Field
            name="professional"
            label="Nome do profissional"
            value={currentVisit?.professional}
            required
          />
          <div className="grid gap-2 sm:grid-cols-2">
            <Field
              name="date"
              label="Data"
              type="date"
              value={currentVisit?.date || today()}
              required
            />
            <Field name="time" label="Horário" type="time" value={currentVisit?.time} required />
          </div>
          <Field name="place" label="Endereço" value={currentVisit?.place} />
          <label className="grid gap-1.5 text-sm font-bold">
            Lembrete simulado
            <select name="reminder" className={field} defaultValue={currentVisit?.reminder || ""}>
              <option value="">Sem lembrete</option>
              <option value="1">Um dia antes</option>
              <option value="0">No dia</option>
            </select>
          </label>
          <Note value={currentVisit?.notes} />
          {saveButton("Salvar consulta")}
        </form>
      )}
    </>
  );
}
